import React from "react";
import AutoLoanBanner from "./components/AutoLoanBanner";
import Image from "next/image";
import Note from "./components/Note";
import AutoLoanRates from "./components/AutoLoanRates";
import ApplicationForm from "./components/ApplicationForm";
import ContactSection from "../sovefi-invest/components/ContactSection";

const page = () => {
  return (
    <div>
      <AutoLoanBanner />
      <div className="my-10 container mx-auto flex items-center justify-center">
        <button className="flex items-center justify-center px-3 py-2 border border-text-darkblue gap-4 hover:bg-blue-50 transition-all duration-200">
          <p className="text-[#3F3F46]">Download Application Form</p>
          <div className="p-1 border-text-darkblue bg-bg-secondary">
            <Image src="/downloadImg.png" alt="form" width={20} height={20} />
          </div>
        </button>
      </div>
      <Note/>
      <AutoLoanRates/>
      <ApplicationForm/>
      <ContactSection/>
    </div>
  );
};

export default page;
