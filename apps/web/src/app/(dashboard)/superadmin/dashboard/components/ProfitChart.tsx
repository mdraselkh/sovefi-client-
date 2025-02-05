"use client";

import React, { useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"; // Adjust the path based on your project

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const ProfitChart: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<"thisWeek" | "lastWeek">("thisWeek");

  const dataByPeriod = {
    thisWeek: {
      labels: ["M", "T", "W", "T", "F", "S", "S"],
      datasets: [
        {
          label: "Profit",
          data: [40, 60, 50, 70, 30, 60, 80],
          backgroundColor: "#6366F1",
        //   borderRadius: 5,
        },
        {
          label: "Additional",
          data: [20, 30, 30, 20, 10, 20, 30],
          backgroundColor: "#A5B4FC",
        //   borderRadius: 5,
        },
      ],
    },
    lastWeek: {
      labels: ["M", "T", "W", "T", "F", "S", "S"],
      datasets: [
        {
          label: "Profit",
          data: [30, 50, 40, 60, 20, 50, 70],
          backgroundColor: "#6366F1",
        //   borderRadius: 5,
        },
        {
          label: "Additional",
          data: [10, 20, 20, 10, 5, 10, 15],
          backgroundColor: "#A5B4FC",
        //   borderRadius: 5,
        },
      ],
    },
  };

  const handlePeriodChange = (value: "thisWeek" | "lastWeek") => {
    setSelectedPeriod(value);
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
      },
    },
    scales: {
      x: {
        stacked: true,
        grid: {
          display: false,
        },
      },
      y: {
        stacked: true,
        beginAtZero: true,
        max: 100,
        ticks: {
          stepSize: 20,
        },
        grid: {
          color: "#E5E7EB",
        },
      },
    },
    barThickness: 20,
  };

  const { labels, datasets } = dataByPeriod[selectedPeriod];

  return (
    <div className="sm:w-[500px] md:w-[40%] md:h-[450px] bg-white px-8 py-10 rounded-md shadow-sm ">
      <div className="flex justify-between items-center mb-12">
        <h2 className="text-lg font-semibold text-gray-800">{selectedPeriod === "thisWeek" ? "Profit This Week" : "Profit Last Week"}</h2>
        {/* ShadCN Select */}
        <Select value={selectedPeriod} onValueChange={handlePeriodChange}>
          <SelectTrigger className="w-28 text-sm font-semibold bg-transparent border-none shadow-none focus:outline-none focus:ring-0">
            <SelectValue>
              {selectedPeriod === "thisWeek" ? "This Week" : "Last Week"}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="thisWeek">This Week</SelectItem>
            <SelectItem value="lastWeek">Last Week</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="w-full h-full">
        <Bar
          data={{
            labels,
            datasets,
          }}
          options={options}
        />
      </div>
    </div>
  );
};

export default ProfitChart;
