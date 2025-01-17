import { createSlice } from "@reduxjs/toolkit";
import { RootState } from ".";

const loadInitialState = () => {
  if (typeof window !== "undefined") {
    const savedData = localStorage.getItem("completeForm");
    return savedData ? JSON.parse(savedData) : {};
  }
  return {};
};

const confirmSlice = createSlice({
  name: "completeForm",
  initialState: loadInitialState(),
  reducers: {
    // completeSubmission(state, action) {
    //   // console.log(action.payload);
    //   const { loanInfo, personalInfo, securityInfo,review } = action.payload;

    //   if (typeof window !== "undefined") {
    //     const completeData = {
    //       loanInfo,
    //       personalInfo,
    //       securityInfo,
    //       review,
    //     };
    //     console.log(completeData);
    //     localStorage.setItem("completeForm", JSON.stringify(completeData));
    //     return completeData;
    //   }

    //   return state;
    // },

    // resetSubmission() {
    //   if (typeof window !== "undefined") {
    //     localStorage.removeItem("completeForm");
    //   }
    //   return {};
    // },
        completeSubmission(state, action) {
      const { loanInfo, personalInfo, securityInfo, review } = action.payload;
      const completeData = { loanInfo, personalInfo, securityInfo, review };

      if (typeof window !== "undefined") {
        localStorage.setItem("completeForm", JSON.stringify(completeData));
      }
      return completeData; 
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
