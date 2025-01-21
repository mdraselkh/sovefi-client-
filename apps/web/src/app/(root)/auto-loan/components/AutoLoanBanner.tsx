import Image from "next/image";
import React from "react";

const AutoLoanBanner = () => {
  return (
    <div className="relative w-full">
      {/* Background Image */}
      <Image
        src="/loanBanner.png"
        alt="Hero Background"
        className="z-0 w-full h-[700px] sm:h-[815px] object-cover"
        width={500}
        height={500}
      />
      <div className="absolute inset-0 bg-black bg-opacity-70 z-5"></div>

      {/* Hero Section */}
      <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center z-10">
        <div className="container mx-auto max-w-3xl flex flex-col items-center sm:items-start justify-center gap-5 px-8 xl:px-0 h-full text-center sm:text-left">
          <h2 className="text-white font-semibold text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-wider leading-snug sm:leading-normal md:leading-relaxed lg:leading-[1.5]">
            Start Your Loan Application
          </h2>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[#00D9FF] font-bold max-w-3xl uppercase">
            Today
          </h1>
        </div>
      </div>
    </div>
  );
};

export default AutoLoanBanner;
