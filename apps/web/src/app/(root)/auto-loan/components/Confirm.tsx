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
import { RootState } from "@/redux/store";
import { usePathname, useRouter } from "next/navigation";
import axiosInstance from "@/lib/axiosInstance";
import { AxiosError, AxiosResponse } from "axios";
import path from "path";

const Confirm = () => {
  const [isSubmit, setIsSubmit] = useState<boolean>(false);
  const dispatch = useDispatch();
  const { loanInfo, personalInfo, securityInfo } =
    useSelector(selectConfirmData);
  const isAuthenticated = useSelector(
    (state: RootState) => state.user.isAuthenticated
  );
  const router = useRouter();
  const pathname = usePathname();
  // console.log(pathname);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = () => {
    if (!isAuthenticated) {
      toast.error("You must be logged in to submit the form.");
      router.push(`/sign-in?redirect=${pathname}`);
      return;
    }

    const {
      applicationType,
      loanAmount,
      loanPurpose,
      loanTerm,
      source,
      paymentMethod,
      rateType,
    } = loanInfo;
    const {
      address,
      city,
      email,
      dob,
      fname,
      grossIncome,
      livingYear,
      maritalStatus,
      occupation,
      phone,
      presentEmp,
      streetAddress,
      yearlyIncome,
      zipCode,
    } = personalInfo;
    const {
      collateralType,
      collateralDesc,
      contactInfo,
      estimatedValue,
      guarantorName,
      guarantorRel,
    } = securityInfo;

    const submissionData = {
      "applicationType": applicationType,
      "amount": loanAmount,
      "purpose": loanPurpose,
      "term": loanTerm,
      "hearAboutUs": source,
      "paymentMethod": paymentMethod,
      "interest": rateType,
      personalInfo: {
        "fullName": fname,
        "email": email,
        "dateOfBirth": dob,
        "phone": phone,
        "maritalState": maritalStatus,
        "address": address,
        "streetAddress": streetAddress,
        "city": city,
        "zipCode": zipCode,
        "livedInAddress": livingYear,
        "presentEmployer": presentEmp,
        "occupation": occupation,
        "monthlyIncome": grossIncome,
        "yearlyIncome": yearlyIncome,
      },
      securityInfo: {
        "collateralType": collateralType,
        "collateralDescription": collateralDesc,
        "estimatedValue": estimatedValue,
        "guarantorsName": guarantorName,
        "guarantorsContact": contactInfo,
        "guarantorsRelationship": guarantorRel,
      },
    };

    console.log("Submission Data:", submissionData);
    // setIsLoading(true);

    // axiosInstance
    //   .post("/loans", submissionData)
    //   .then((response: AxiosResponse) => {
    //     console.log("Response:", response.data);
    //     toast.success("Application Form submitted successfully!");
    //     handleReset();
    //   })
    //   .catch((error: AxiosError) => {
    //     console.error("Error:", error.response?.data || error.message);
    //     toast.error(error.message || "Something went wrong");
    //   })
    //   .finally(() => {
    //     setIsLoading(false);
    //   });

    // dispatch(completeSubmission(submissionData));
    // console.log("Dispatched completeSubmission action.");
    // console.log("Form submitted successfully:", submissionData);
    // toast.success("Form submitted successfully");

    // setIsSubmit(true);

    // handleReset();
  };

  const handleReset = () => {
    dispatch(resetLoanForm());
    dispatch(resetPersonalForm());
    dispatch(resetSecurityForm());
    console.log("Form reset successfully.");
  };

  return (
    <div
      id="confirm-form-section"
      className="w-full flex items-center justify-center flex-col gap-10"
    >
      {!isSubmit && (
        <>
          <LoanInfoForm setActiveTab={() => {}} activeTab="confirm" />
          <PersonalInfoForm setActiveTab={() => {}} activeTab="confirm" />
          <SecurityInfoForm setActiveTab={() => {}} activeTab="confirm" />

          <div className="w-full">
            <button
              onClick={handleSubmit}
              className={`rounded-md text-center py-[8px] w-full text-xl text-white font-semibold flex items-center justify-center gap-2 ${isLoading ? "bg-[#4e78d3]" : "bg-[#2563EB]"}`}
              disabled={isLoading}
            >
              {isLoading && (
                <div
                  className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"
                  aria-label="Loading"
                ></div>
              )}
              {isLoading ? "Submitting" : "Submit"}
            </button>
          </div>
        </>
      )}

      {isSubmit && (
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-green-500">
            Application Form Submitted Successfully!
          </h2>
        </div>
      )}
    </div>
  );
};

export default Confirm;
