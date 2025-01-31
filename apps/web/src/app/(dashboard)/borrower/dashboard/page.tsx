'use client'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import React, { useState } from "react";
import LineChart from "./components/LineChart";
import TransactionHistory from "./components/TransactionHistory";
import CardSlider from "./components/CardSlider";

const Page = () => {

  const [sortOption, setSortOption] = useState("yearly");

  const handleSelectChange = (value: string) => {
    setSortOption(value);
  };

  return (
    <div className="py-5 ">
      <p>
        Next Repayment Date:{" "}
        <span className="text-text-graylight text-sm"> 01/02/2025</span>
      </p>
      <div className="my-4 p-6 border-t border-b flex items-center justify-between">
        <div className="flex items-center justify-between gap-10">
          <div className="flex flex-col items-start gap-2">
            <p className="text-xl font-semibold">June 4, 2020</p>
            <p className="text-sm text-blue-400">Sirus Bank</p>
          </div>

          <Select>
            <SelectTrigger className="w-24 text-sm font-semibold bg-transparent text-text-graylight border-text-graylight rounded-full ">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="method1">Method1</SelectItem>
              <SelectItem value="method">Method2</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <h2 className="text-2xl text-red-500">$ 10,000.00</h2>
        <button className="px-6 py-3 bg-blue-700 rounded-l-full rounded-r-full text-white">
          Make Repayment
        </button>
      </div>

      <p className="px-6 mt-16">Total Loan Repayment</p>
      <div className="my-4 bg-white p-6 border-t border-b flex flex-col items-start gap-10">
        <div className="flex items-center w-full justify-between">
          <h2 className="text-2xl text-blue-600">$ 24,000.00</h2>
          <div className="flex items-center gap-5">
            <p className="text-text-graylight">Sort By:</p>
            <Select onValueChange={handleSelectChange}>
              <SelectTrigger className="w-28 text-sm font-semibold bg-transparent text-text-graylight border-text-graylight rounded-full ">
                <SelectValue placeholder="Yearly" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="yearly">Yearly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="w-full">
          <LineChart sortOption={sortOption}/>
        </div>
      </div>

      <div className="mt-8 px-4 flex  items-start justify-between gap-10">
        <div className="w-1/2">
        <TransactionHistory/>

        </div>
        <div className="w-1/2">
        <CardSlider/>

        </div>

      </div>
    </div>
  );
};

export default Page;
