"use client";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  completeSubmission,
  selectConfirmData,
} from "@/redux/store/confirmSlice";
import { resetLoanForm } from "@/redux/store/loanFormSlice";
import { resetPersonalForm } from "@/redux/store/personalInfoSlice";
import { resetSecurityForm } from "@/redux/store/securityInfoSlice";
import LoanInfoForm from "./LoanInfoForm";
import PersonalInfoForm from "./PersonalInfoForm";
import SecurityInfoForm from "./SecurityInfoForm";
import { toast } from "sonner";

const Confirm = () => {
  const [isSubmit, setIsSubmit] = useState<boolean>(false);
  const dispatch = useDispatch();
  const { loanInfo, personalInfo, securityInfo } =
    useSelector(selectConfirmData);

  const handleSubmit = () => {
    const submissionData = {
      loanInfo,
      personalInfo,
      securityInfo,
    };

    console.log("Submission Data:", submissionData);

    dispatch(completeSubmission(submissionData));
    console.log("Dispatched completeSubmission action.");
    console.log("Form submitted successfully:", submissionData);
    toast.success("Form submitted successfully");

    setIsSubmit(true);

    handleReset();
  };

  const handleReset = () => {
    dispatch(resetLoanForm());
    dispatch(resetPersonalForm());
    dispatch(resetSecurityForm());
    console.log("Form reset successfully.");
  };

  return (
    <div className="w-full flex items-center justify-center flex-col gap-10">
      {!isSubmit && (
        <>
          <LoanInfoForm setActiveTab={() => {}} activeTab="confirm" />
          <PersonalInfoForm setActiveTab={() => {}} activeTab="confirm" />
          <SecurityInfoForm setActiveTab={() => {}} activeTab="confirm" />

          <div className="w-full">
            <button
              onClick={handleSubmit}
              className="rounded-md bg-[#2563EB] text-center py-[8px] w-full text-xl text-white font-semibold"
            >
              Submit
            </button>
          </div>
        </>
      )}

      {isSubmit && (
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-green-500">
            Form Submitted Successfully!
          </h2>
        </div>
      )}
    </div>
  );
};

export default Confirm;
