import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface PersonalInfoForm {
  fname: string;
  dob: string;
  socialSecurity: string;
  address: string;
  email: string;
  phone: string;
  empDetails: string;
  grossIncome: string;
  otherIncome: string;
  bankInfo: string;
  amount: string;
}

const defaultState: PersonalInfoForm = {
  fname: "",
  dob: "",
  socialSecurity: "",
  address: "",
  email: "",
  phone: "",
  empDetails: "",
  grossIncome: "",
  otherIncome: "",
  bankInfo: "",
  amount: "",
};

const loadInitialState = (): PersonalInfoForm => {
  if (typeof window !== "undefined") {
    const savedState = localStorage.getItem("personalInfo");
    return savedState ? JSON.parse(savedState) : defaultState;
  }
  return defaultState;
};

const personalFormSlice = createSlice({
  name: "personalInfo",
  initialState: loadInitialState(),
  reducers: {
    updateForm(state, action: PayloadAction<Partial<PersonalInfoForm>>) {
      Object.assign(state, action.payload);
      if (typeof window !== "undefined") {
        localStorage.setItem("personalInfo", JSON.stringify(state)); // Save to localStorage in the browser
      }
    },
    resetForm() {
      if (typeof window !== "undefined") {
        localStorage.removeItem("personalInfo"); 
      }
      return defaultState; 
    },
  },
});

export const { updateForm } = personalFormSlice.actions;
export default personalFormSlice.reducer;
