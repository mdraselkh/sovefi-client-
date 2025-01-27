"use client";
import React, { useState } from "react";
import LoanInfoForm from "./LoanInfoForm";
import PersonalInfoForm from "./PersonalInfoForm";
import SecurityInfoForm from "./SecurityInfoForm";
import Confirm from "./Confirm";
import BasicRequirement from "./BasicRequirement";


type TabName = "loan-info" | "personal-info" | "security-info" | "confirm";

const ApplicationForm = () => {
  const [activeTab, setActiveTab] = useState<TabName>("loan-info");
  const [completedTabs, setCompletedTabs] = useState<Record<TabName, boolean>>({
    "loan-info": false,
    "personal-info": false,
    "security-info": false,
    "confirm": false,
  });



const handleNextTab = (currentTab: TabName) => {
    console.log(currentTab);
    const nextTab = {
      "loan-info": "personal-info",
      "personal-info": "security-info",
      "security-info": "confirm",
      "confirm": "confirm", 
    }[currentTab] as TabName | undefined;
    console.log(nextTab);
  
    if (nextTab) {
      setCompletedTabs((prev) => ({ ...prev, [currentTab]: true }));
      setActiveTab(nextTab);
    }
  };

  const isDisabled = (tab: TabName): boolean => {
    const tabOrder: TabName[] = ["loan-info", "personal-info", "security-info", "confirm"];
    const currentIndex = tabOrder.indexOf(tab);
    return currentIndex > 0 && !completedTabs[tabOrder[currentIndex - 1]];
  };

  console.log(activeTab);

  return (
    <div id="form-section" className="my-12 container mx-auto px-5 lg:px-0">
      <div id="upper-form" className="px-5 lg:px-0">
        <h1  className="uppercase text-3xl sm:text-4xl lg:text-5xl px-11 py-3 bg-bg-secondary text-white font-bold tracking-wider max-w-3xl">
          Fill up the application
        </h1>
      </div>

      {/* Tab buttons for navigation */}
      <div
        className={`max-w-full sm:max-w-[807px] my-8 flex items-center border text-xs sm:text-lg gap-1 sm:gap-3 ${activeTab === "loan-info" ? "rounded-l-full" : activeTab === "confirm" ? "rounded-r-full" : "rounded-none"}`}
      >
        <button
          className={` ${activeTab === "loan-info" ? "bg-bg-ternary rounded-l-full h-full text-white px-4 py-3" : "ml-3 border py-1 px-4 text-black"} ${isDisabled("loan-info") ? "opacity-50 cursor-not-allowed" : ""}`}
          onClick={() => !isDisabled("loan-info") && setActiveTab("loan-info")}
        >
          Loan Information
        </button>
        <button
          className={` ${activeTab === "personal-info" ? "bg-bg-ternary rounded-l-full rounded-r-full h-full text-white px-4 py-3" : "border py-1 px-4 text-black"} ${isDisabled("personal-info") ? "opacity-50 cursor-not-allowed" : ""}`}
          onClick={() => !isDisabled("personal-info") && setActiveTab("personal-info")}
        >
          Personal Information
        </button>
        <button
          className={` ${activeTab === "security-info" ? "bg-bg-ternary rounded-l-full rounded-r-full h-full text-white px-4 py-3" : "border py-1 px-4 text-black"} ${isDisabled("security-info") ? "opacity-50 cursor-not-allowed" : ""}`}
          onClick={() => !isDisabled("security-info") && setActiveTab("security-info")}
        >
          Security Information
        </button>
        <button
          className={` ${activeTab === "confirm" ? "bg-bg-ternary rounded-r-full h-full text-white px-4 py-3" : "mr-3 border py-1 px-2 text-black"} ${isDisabled("confirm") ? "opacity-50 cursor-not-allowed" : ""}`}
          onClick={() => !isDisabled("confirm") && setActiveTab("confirm")}
        >
          Confirm Submission
        </button>
      </div>
      <BasicRequirement />

     
      {activeTab === "loan-info" && <LoanInfoForm setActiveTab={handleNextTab} />}
      {activeTab === "personal-info" && <PersonalInfoForm setActiveTab={handleNextTab} />}
      {activeTab === "security-info" && <SecurityInfoForm setActiveTab={handleNextTab} />}
      {activeTab === "confirm" && <Confirm  />}
      
     
    </div>
  );
};

export default ApplicationForm;
