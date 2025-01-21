"use client";

import React, { useState } from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

ChartJS.register(ArcElement, Tooltip, Legend);

const VisitorsAnalyticsChart: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<"monthly" | "weekly">(
    "monthly"
  );

  const dataByPeriod = {
    monthly: { labels: ["Desktop", "Tablet"], values: [65, 35] },
    weekly: { labels: ["Desktop", "Tablet"], values: [45, 55] },
  };

  const { labels, values } = dataByPeriod[selectedPeriod];

  const data = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: ["#3C50E0", "#6577F3"],
        hoverBackgroundColor: ["#3C50E0", "#6577F3"],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    cutout: "70%",
    plugins: {
      tooltip: {
        enabled: true,
      },
    },
  };

  const handlePeriodChange = (value: "monthly" | "weekly") => {
    setSelectedPeriod(value);
  };

  return (
    <div className="w-[50%] h-[450px] bg-white p-6 rounded-md shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">
          Visitors Analytics
        </h2>
        <Select value={selectedPeriod} onValueChange={handlePeriodChange}>
          <SelectTrigger className="w-24 text-sm font-semibold bg-transparent border-none shadow-none focus:outline-none focus:border-none focus:ring-0">
          <SelectValue>{selectedPeriod === "monthly" ? "Monthly" : "Weekly"}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="monthly">Monthly</SelectItem>
            <SelectItem value="weekly">Weekly</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="relative flex items-center justify-center w-full h-[300px]">
        <Doughnut data={data} options={options} />
      </div>
      <div className="flex justify-between mt-4 w-full gap-10">
        <div className="flex items-center gap-2 w-1/2">
          <span className="h-3 w-3 rounded-full bg-teal-500"></span>
          <div className="flex items-center justify-between w-full">
            <p className="text-sm font-medium">{labels[0]}</p>
            <p className="text-sm text-gray-500">{values[0]}%</p>
          </div>
        </div>
        <div className="flex items-center gap-2 w-1/2">
          <span className="h-3 w-3 rounded-full bg-indigo-500"></span>
          <div className="flex items-center justify-between w-full">
            <p className="text-sm font-medium">{labels[1]}</p>
            <p className="text-sm text-gray-500">{values[1]}%</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisitorsAnalyticsChart;
