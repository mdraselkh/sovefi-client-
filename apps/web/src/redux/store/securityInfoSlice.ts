import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface SecurityInfo {
    collateralType: string;
    collateralDesc: string;
    estimatedValue: string;
    guarantorName: string;
    contactInfo: string;
    guarantorRel: string;
    
  }

const defaultState: SecurityInfo = {
  collateralType: "property",
  collateralDesc: "",
  estimatedValue: "",
  guarantorName: "",
  contactInfo: "",
  guarantorRel: "",
};

const loadInitialState = (): SecurityInfo => {
  if (typeof window !== "undefined") {
    const savedState = localStorage.getItem("securityInfo");
    return savedState ? JSON.parse(savedState) : defaultState;
  }
  return defaultState;
};

const securityFormSlice = createSlice({
  name: "securityInfo",
  initialState: loadInitialState(),
  reducers: {
    updateForm(state, action: PayloadAction<Partial<SecurityInfo>>) {
      Object.assign(state, action.payload);
      if (typeof window !== "undefined") {
        localStorage.setItem("securityInfo", JSON.stringify(state)); // Save to localStorage in the browser
      }
    },
    resetSecurityForm() {
      if (typeof window !== "undefined") {
        localStorage.removeItem("securityInfo"); 
      }
      return defaultState; 
    },
  },
});

export const { updateForm, resetSecurityForm } = securityFormSlice.actions;
export default securityFormSlice.reducer;
