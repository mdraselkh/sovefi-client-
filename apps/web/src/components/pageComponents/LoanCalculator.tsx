"use client";
import React, { useState, useEffect } from "react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Slider } from "../ui/slider";
import Link from "next/link";

type LoanType = {
  baseRate: number;
  maxTerm: number;
};

const loanData: Record<string, LoanType> = {
  "new-auto": {
    baseRate: 4.5,
    maxTerm: 72,
  },
  "used-auto": {
    baseRate: 5.5,
    maxTerm: 72,
  },
};

const LoanCalculator = () => {
  const [activeTab, setActiveTab] = useState<"new-auto" | "used-auto">("new-auto");
  const [loanAmount, setLoanAmount] = useState<number>(25000);
  const [creditScore, setCreditScore] = useState<number>(700);
  const [termLength, setTermLength] = useState<number>(36);
  const [monthlyPayment, setMonthlyPayment] = useState<number>(749.16);
  const [totalInterest, setTotalInterest] = useState<number>(1969.77);
  const [apr, setApr] = useState<number>(4.99);

  useEffect(() => {
    const loanType = loanData[activeTab];
    if (!loanType) return;

    const rateAdjustment = creditScore > 750 ? -1 : creditScore < 650 ? 1 : 0; // Adjust rate based on credit score
    const finalApr = loanType.baseRate + rateAdjustment;
    setApr(finalApr);

    // Calculate monthly payment and total interest
    const principal = loanAmount;
    const interestRate = finalApr / 100 / 12; // Monthly interest rate
    const term = termLength; // Loan term in months
    const monthlyPaymentCalc =
      (principal * interestRate) /
      (1 - Math.pow(1 + interestRate, -term));
    setMonthlyPayment(parseFloat(monthlyPaymentCalc.toFixed(2)));

    const totalPayment = monthlyPaymentCalc * term;
    const interest = totalPayment - principal;
    setTotalInterest(parseFloat(interest.toFixed(2)));
  }, [activeTab, loanAmount, creditScore, termLength]);

  return (
    <div className="container mx-auto py-8 mt-36">
      <div className="flex flex-col items-center justify-center w-full gap-3">
        <h1 className="text-white text-center font-bold text-3xl md:text-6xl px-8 py-2 bg-bg-secondary">
          Welcome To Sovefi
        </h1>
        <p className="text-xl md:text-3xl tracking-wider text-center text-text-gray">
          {" "}
          (A Marketplace For Meeting Borrowers & Lenders).
        </p>
      </div>
      <div className="flex flex-col lg:flex-row items-center justify-between gap-10 xl:gap-0 w-full mt-8 px-5 lg:px-0">
        <div className="flex flex-col items-start justify-between gap-4 w-full lg:w-[45%]">
          <div className="flex flex-col items-start gap-2 w-full lg:w-auto">
            <h1 className="font-semibold text-black text-3xl">Auto Loan Calculator</h1>
            <p className="text-xs text-text-graylight">
              Estimated rates, payment, and loan amounts are based on figures
              and the rating you have selected
            </p>
            <div className="flex">
              <button
                className={`px-2 py-1 border border-gray-200 ${
                  activeTab === "new-auto" ? "bg-white text-text-gray" : "bg-bg-secondary text-white "
                } font-semibold `}
                onClick={() => setActiveTab("new-auto")}
              >
                New Auto
              </button>
              <button
                className={`px-2 py-1 border border-gray-200 ${
                  activeTab === "used-auto" ? "bg-white text-text-gray" : "bg-bg-secondary text-white "
                } font-semibold `}
                onClick={() => setActiveTab("used-auto")}
              >
                Used Auto
              </button>
            </div>
            <div className="space-y-4 mt-2 w-full">
              <div>
                <Label htmlFor="loan-amount">Loan Amount</Label>
                <Input
                  id="loan-amount"
                  placeholder="$25,000"
                  type="number"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                />
              </div>
              <div>
                <Label htmlFor="credit-score">Credit Score</Label>
                <Input
                  id="credit-score"
                  placeholder="Enter your credit score"
                  type="number"
                  value={creditScore}
                  onChange={(e) => setCreditScore(Number(e.target.value))}
                />
              </div>
              <div>
                <Label>Term Length</Label>
                <Slider
                  defaultValue={[36]}
                  max={loanData[activeTab].maxTerm}
                  step={12}
                  value={[termLength]}
                  onValueChange={(value) => setTermLength(value[0])}
                  className="my-4"
                />
                <div className="flex flex-col items-start w-full">
                  <div className="flex items-center justify-between w-full">
                    <span>12 months</span>
                    <span>{loanData[activeTab].maxTerm} months</span>
                  </div>
                  <span className="text-text-graylight">
                    Selected Term Length: {termLength} months
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex w-full lg:w-[55%] bg-bg-secondary items-center p-5 md:px-10 md:py-12 flex-col justify-between gap-8">
          <div className="flex items-start w-full">
            <p className="text-xl font-semibold text-white">Estimated Monthly Payment</p>
          </div>
          <div className="flex items-start w-full">
            <p className="text-3xl font-semibold text-white">${monthlyPayment}</p>
          </div>
          <div className="w-full flex flex-col gap-1 text-sm md:text-base">
            <p className="text-gray-300 text-left">Estimated APR: {apr}%</p>
            <span className="flex items-center justify-between">
              <p className="text-gray-300 text-left">Principle</p>
              <p className="text-gray-300 text-left">${loanAmount}</p>
            </span>
            <span className="flex items-center justify-between">
              <p className="text-gray-300 text-left">Term Length</p>
              <p className="text-gray-300 text-left">{termLength} Months</p>
            </span>
            <div className="flex items-start justify-between">
              <p className="text-gray-300 text-left">Total Interest</p>
              <Link href='/auto-loan#upper-form'>
              <button className="w-[120px] sm:w-[160px] lg:w-[240px] font-semibold py-2 bg-white text-text-darkblue">
                Apply Now
              </button>
              </Link>
              <p className="text-gray-300 text-left">${totalInterest}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoanCalculator;
