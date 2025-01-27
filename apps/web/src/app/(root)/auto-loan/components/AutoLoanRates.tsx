import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";

const AutoLoanRates = () => {
  return (
    <div className="my-16 container mx-auto px-5 lg:px-0">
      <div className="flex flex-col items-center justify-center gap-3">
        <h1 className="font-semibold max-w-3xl text-[#3F3F46] text-3xl sm:text-4xl md:text-5xl text-center">
          Discover Your Savings With Our Competitive{" "}
          <span className="text-text-darkblue">Auto Loan Rates </span>
        </h1>
        <div className="h-3 w-[300px] sm:w-[430px] bg-bg-secondary"></div>
        <p className="text-text-graylight text-lg sm:text-xl md:text-2xl text-center max-w-7xl">
          Whether you&apos;re purchasing a new or used vehicle or looking to
          refinance an existing auto loan from another lender, we&apos;re here
          to assist you every step of the way.
        </p>
      </div>
      <div className="flex flex-col md:flex-row items-center justify-between mt-8 gap-8 md:gap-0">
        <div className="lg:w-[500px] lg:h-[490px] px-4 py-10 flex flex-col items-start justify-between border border-gray-50 shadow-md">
          <h2 className="text-text-darkblue text-3xl font-semibold">
            New and Used Auto Loans
          </h2>
          <div className="text-lg">
            <p className="text-text-gray">
              Get on the road quickly with our streamlined auto loan process.
            </p>
            <ul className=" flex flex-col items-start gap-2 py-2  text-text-gray">
              <li className="flex items-start gap-3">
                <span className=" w-5 md:w-4 h-3 rounded-full bg-bg-secondary mt-2"></span>
                <p>
                  <span className="text-text-darkblue font-semibold">
                    Fast Decisions:{" "}
                  </span>
                  Receive loan decisions within seconds in most cases.
                </p>
              </li>

              <li className="flex items-start gap-3">
                <span className="w-6 md:w-5 h-3 rounded-full bg-bg-secondary mt-2"></span>
                <p>
                  <span className="text-text-darkblue font-semibold">
                    Exclusive Savings:{" "}
                  </span>
                  Take advantage of special discounts designed for military
                  members.
                </p>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 md:w-5 h-3 rounded-full bg-bg-secondary mt-2"></span>
                <p>
                  <span className="text-text-darkblue font-semibold">
                    Flexible Payment Plans:{" "}
                  </span>
                  Choose from a variety of repayment options to fit your budget.
                </p>
              </li>
            </ul>
          </div>
          <Link href='/auto-loan#form-section'><Button variant="default">Apply Now</Button></Link>

        </div>
        <div className="h-4 w-[420px] md:w-4 md:h-[420px] bg-bg-secondary rounded-t-full rounded-b-full"></div>
        <div className="lg:w-[500px] lg:h-[490px] px-4 py-10 flex flex-col items-start justify-between border border-gray-50 shadow-md gap-4 md:gap-0">
          <h2 className="text-text-darkblue text-3xl font-semibold">
            Refinance Your Auto Loan
          </h2>
          <div className="text-lg">
            <p className="text-text-gray">
            Unlock potential savings and flexible options by refinancing your car loan.
            </p>
            <ul className=" flex flex-col items-start gap-2 py-2  text-text-gray">
              <li className="flex items-start gap-3">
                <span className="w-4 h-3 rounded-full bg-bg-secondary mt-2"></span>
                <p>
                  <span className="text-text-darkblue font-semibold">
                  Lower Costs:{" "}
                  </span>
                  Reduce your interest rate, monthly payment, or both.
                </p>
              </li>

              <li className="flex items-start gap-3">
                <span className="w-5 h-3 rounded-full bg-bg-secondary mt-2"></span>
                <p>
                  <span className="text-text-darkblue font-semibold">
                  Flexible Terms:{" "}
                  </span>
                  Enjoy loan terms tailored to your financial needs.
                </p>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-3 rounded-full bg-bg-secondary mt-2"></span>
                <p>
                  <span className="text-text-darkblue font-semibold">
                  24/7 Support:{" "}
                  </span>
                  Access dedicated, stateside member representatives anytime.
                </p>
              </li>
            </ul>
          </div>
          <Link href='/auto-loan#form-section'><Button variant="default">Apply Now</Button></Link>
        </div>
      </div>
    </div>
  );
};

export default AutoLoanRates;
