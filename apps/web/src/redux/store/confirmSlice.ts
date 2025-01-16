import { createSlice } from "@reduxjs/toolkit";
import { RootState } from ".";

const confirmSlice = createSlice({
  name: "confirm",
  initialState: {},
  reducers: {
    completeSubmission(state, action) {
      const { loanInfo, personalInfo, securityInfo } = action.payload;

      if (typeof window !== "undefined") {
        const completeData = {
          loanInfo,
          personalInfo,
          securityInfo,
        };
        localStorage.setItem("completeForm", JSON.stringify(completeData));
        return completeData;
      }

      return state;
    },

    resetSubmission() {
      if (typeof window !== "undefined") {
        localStorage.removeItem("completeForm");
      }
      return {};
    },
  },
});

export const { completeSubmission, resetSubmission } = confirmSlice.actions;

export const selectConfirmData = (state: RootState) => ({
  loanInfo: state.loanForm,
  personalInfo: state.personalinfo,
  securityInfo: state.securityinfo,
});

export default confirmSlice.reducer;
