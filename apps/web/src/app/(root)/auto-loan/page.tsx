"use client";
import React, { useRef } from "react";
import AutoLoanBanner from "./components/AutoLoanBanner";
import Image from "next/image";
import Note from "./components/Note";
import AutoLoanRates from "./components/AutoLoanRates";
import ApplicationForm from "./components/ApplicationForm";
import ContactSection from "../sovefi-invest/components/ContactSection";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import DownLoadAppForm from "./components/DownLoadAppForm";

const Page: React.FC = () => {
  const contentRef = useRef<HTMLDivElement | null>(null);

  const handleDownload = async () => {
    const content = contentRef.current;
    if (!content) return;

    try {
      const canvas = await html2canvas(content, {
        scale: 3, // High resolution for better quality
        useCORS: true,
      });

      const imgData = canvas.toDataURL("image/png");

      // Create a new PDF document
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      // Canvas dimensions
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;

      // Scale the image to fit the PDF page
      const scaleFactor = Math.min(
        pdfWidth / canvasWidth,
        pdfHeight / canvasHeight
      );
      const imgWidth = canvasWidth * scaleFactor;
      const imgHeight = canvasHeight * scaleFactor;

      const marginX = (pdfWidth - imgWidth) / 2; // Center horizontally
      const marginY = (pdfHeight - imgHeight) / 2; // Center vertically

      pdf.addImage(imgData, "PNG", marginX, marginY, imgWidth, imgHeight);
      pdf.save("LoanApplication.pdf");
    } catch (error) {
      console.error("Error generating PDF:", error);
    }
  };

  return (
    <div>
      <AutoLoanBanner />
      <div className="my-10 container mx-auto flex items-center justify-center">
        {/* Hidden Content for PDF */}
        <div
          ref={contentRef}
          className="bg-white px-8 rounded shadow absolute top-[-9999px] left-[-9999px]"
          style={{ width: "1200px", margin: "0 auto" }}
        >
          <DownLoadAppForm/>
        </div>

        {/* Download Button */}
        <button
          onClick={handleDownload}
          className="flex items-center justify-center px-3 py-2 border border-text-darkblue gap-4 hover:bg-blue-50 transition-all duration-200"
        >
          <p className="text-[#3F3F46]">Download Application Form</p>
          <div className="p-1 border-text-darkblue bg-bg-secondary">
            <Image src="/downloadImg.png" alt="form" width={20} height={20} />
          </div>
        </button>
      </div>
      <Note />
      <AutoLoanRates />
    

      <ApplicationForm />
     
      <ContactSection />
    </div>
  );
};

export default Page;
