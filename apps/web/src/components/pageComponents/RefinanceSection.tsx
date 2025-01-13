import Image from "next/image";
import React from "react";

const RefinanceSection = () => {
  return (
    <div className="relative w-full mt-72">
      <Image
        src="/refinanceBg.png"
        alt="Hero Background"
        className="z-0 w-full h-[580px] object-cover"
        width={500}
        height={500}
      />
      <div className="absolute inset-0 bg-black bg-opacity-70 z-5"></div>

      {/* Hero Section */}
      <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center z-10">
        <div className="container mx-auto max-w-7xl flex flex-col items-center justify-center gap-3 px-8 xl:px-0">
          <h3 className="text-white font-semibold text-5xl text-center">
            Refinance Your Car
          </h3>
          <p className=" text-2xl text-white max-w-3xl text-center tracking-widest">
            Start saving by refinancing your auto loan.
          </p>
          <button className="mt-5  bg-gradient-to-l from-[#2B77E1]/80 to-[#1E5EB7]/60 backdrop-blur-lg shadow-md text-white text-lg px-8 py-3">
            Apply to Refinance Your Auto Loan
          </button>
        </div>
      </div>
    </div>
  );
};

export default RefinanceSection;
