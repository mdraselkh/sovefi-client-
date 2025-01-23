import Image from "next/image";
import Link from "next/link";
import React from "react";

const RefinanceSection = () => {
  return (
    <div className="relative w-full -mt-20 sm:-mt-32 z-0">
      <Image
        src="/refinanceBg.png"
        alt="Hero Background"
        className="z-0 w-full h-[300px] sm:h-[400px] md:h-[480px] lg:h-[580px] object-cover"
        width={500}
        height={500}
      />
      <div className="absolute inset-0 bg-black bg-opacity-50 z-5"></div>

      {/* Hero Section */}
      <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center z-10">
        <div className="container mx-auto max-w-7xl flex flex-col items-center justify-center gap-4 px-4 sm:px-6 lg:px-8">
          <h3 className="text-white font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-center">
            Refinance Your Car
          </h3>
          <p className="text-lg sm:text-xl md:text-2xl text-white max-w-3xl text-center tracking-widest">
            Start saving by refinancing your auto loan.
          </p>
          <Link href='/auto-loan'>
          <button className="mt-5 bg-gradient-to-l from-[#2B77E1]/80 to-[#1E5EB7]/60 backdrop-blur-lg shadow-md text-white text-base sm:text-lg px-6 sm:px-8 py-2.5 sm:py-3">
            Apply to Refinance Your Auto Loan
          </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RefinanceSection;
