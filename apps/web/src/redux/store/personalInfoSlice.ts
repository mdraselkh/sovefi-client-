import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface PersonalInfoForm {
  fname: string;
  dob: string;
  email: string;
  phone: string;
  maritalStatus:string;
  address: string;
  streetAddress: string;
  city: string;
  zipCode: string;
  livingYear: string;
  presentEmp: string;
  occupation: string;
  grossIncome: string;
  yearlyIncome: string;
}

const defaultState: PersonalInfoForm = {
  fname: "",
  dob: "",
  email: "",
  phone: "",
  maritalStatus:"Single",
  address: "",
  streetAddress: "",
  city: "",
  zipCode: "",
  livingYear: "",
  presentEmp: "",
  occupation: "",
  grossIncome: "",
  yearlyIncome: "",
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
    resetPersonalForm() {
      if (typeof window !== "undefined") {
        localStorage.removeItem("personalInfo"); 
      }
      return defaultState; 
    },
  },
});

export const { updateForm,resetPersonalForm } = personalFormSlice.actions;
export default personalFormSlice.reducer;
