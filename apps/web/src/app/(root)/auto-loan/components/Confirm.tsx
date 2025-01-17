"use client";
import React, { useState } from "react";
import BasicRequirement from "./BasicRequirement";
import { Textarea } from "@/components/ui/textarea";
import { z } from "zod";
import { useDispatch, useSelector } from "react-redux";
import {
  completeSubmission,
  selectConfirmData,
} from "@/redux/store/confirmSlice";
import { resetLoanForm } from "@/redux/store/loanFormSlice";
import { resetPersonalForm } from "@/redux/store/personalInfoSlice";
import { resetSecurityForm } from "@/redux/store/securityInfoSlice";

const confirmForm = z.object({
  review: z.string().optional(),
});

const Confirm = () => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    review: "",
  });
  const { loanInfo, personalInfo, securityInfo } =
    useSelector(selectConfirmData);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const result = confirmForm.safeParse(formData);
    if (result.success) {
      const submissionData = {
        loanInfo,
        personalInfo,
        securityInfo,
        review: formData.review,
      };

      console.log("Submission Data:", submissionData);

      // Dispatch the action
      dispatch(completeSubmission(submissionData));
      console.log("Dispatched completeSubmission action.");
      console.log("Form submitted successfully:", submissionData);

      handleReset();
    } else {
      console.error("Validation failed", result.error.errors);
    }
  };

  const handleReset = () => {
    dispatch(resetLoanForm());
    dispatch(resetPersonalForm());
    dispatch(resetSecurityForm());
    setFormData({ review: "" });
    console.log("Form reset successfully.");
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  return (
    <div className="w-full">
      <BasicRequirement />
      <div className="w-full py-10 flex items-center justify-center flex-col">
        <h1 className="mt-8 xl:w-1/2 text-white text-2xl md:text-3xl font-semibold px-4 py-3 bg-bg-secondary text-center ">
          Confirm Your All Submission Information
        </h1>

        <form
          onSubmit={handleSubmit}
          className="py-10 w-full xl:w-1/2 flex flex-col items-center justify-center gap-5"
        >
          <Textarea
            rows={6}
            placeholder="Review your information"
            name="review"
            value={formData.review}
            onChange={handleChange}
            className="rounded-none border-2 border-text-darkblue"
          />

          <div className="w-full">
            <button
              type="submit"
              className="bg-bg-secondary text-center py-[11px] w-full text-2xl text-white font-semibold"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Confirm;
