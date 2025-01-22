"use client";

import React, { useState } from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Image from "next/image";

ChartJS.register(ArcElement, Tooltip, Legend);

const Balances: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<keyof typeof dataByPeriod>("january");

  const dataByPeriod = {
    january: {
      labels: ["Balance Out", "Balance In", "Savings"],
      values: [2311, 2311, 2343],
      availableBalance: 5000,
    },
    february: {
      labels: ["Balance Out", "Balance In", "Savings"],
      values: [2100, 2300, 2400],
      availableBalance: 5300,
    },
    march: {
      labels: ["Balance Out", "Balance In", "Savings"],
      values: [2000, 2200, 2500],
      availableBalance: 5600,
    },
    april: {
      labels: ["Balance Out", "Balance In", "Savings"],
      values: [1900, 2100, 2600],
      availableBalance: 6000,
    },
    // Add other months here...
  };

  const { labels, values, availableBalance } = dataByPeriod[selectedPeriod];

  const data = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: ["#3C50E0", "#6577F3", "#FFC700"],
        hoverBackgroundColor: ["#3C50E0", "#6577F3", "#FFC700"],
        borderWidth: 5,
      },
    ],
  };

  const options = {
    responsive: true,
    cutout: "60%",
    plugins: {
      tooltip: {
        enabled: true,
      },
    },
  };

  const handlePeriodChange = (value: keyof typeof dataByPeriod) => {
    setSelectedPeriod(value);
  };

  return (
    <div className="w-full min-h-screen bg-white p-6 rounded-md shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Balances</h2>
        <div className="flex flex-col items-center justify-center gap-10">
          <Select value={selectedPeriod} onValueChange={handlePeriodChange}>
            <SelectTrigger className="w-52 text-4xl font-semibold bg-transparent border-none shadow-none focus:outline-none focus:border-none focus:ring-0">
              <SelectValue>{selectedPeriod.charAt(0).toUpperCase() + selectedPeriod.slice(1)}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              {Object.keys(dataByPeriod).map((month) => (
                <SelectItem key={month} value={month}>
                  {month.charAt(0).toUpperCase() + month.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-full bg-[#F1F5F9] flex items-center justify-center">
              <Image src="/avlmoney.svg" alt="money" width={20} height={20} />
            </div>
            <div className="flex flex-col items-start gap-2">
              <p className="font-semibold text-xl">${availableBalance}</p>
              <p className="text-[#64748B]">Available Balance</p>
            </div>
          </div>
        </div>
        <div></div>
      </div>
      <div className="mt-5 relative flex items-center justify-center w-full h-[550px]">
        <Doughnut data={data} options={options} />
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between  max-w-3xl gap-10 w-full mx-auto">
        {labels.map((label, index) => (
          <div key={index} className="flex items-start gap-2">
            <span
              className={`h-3 w-4 mt-1 rounded-full ${
                index === 0 ? "bg-[#3C50E0]" : index === 1 ? "bg-indigo-500" : "bg-yellow-500"
              }`}
            ></span>
            <div className="flex flex-col items-start justify-between  w-full">
              <p className="text-[#64748B] font-medium">{label}</p>
              <p className="text-2xl font-semibold">${values[index]}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Balances;
