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

ChartJS.register(ArcElement, Tooltip, Legend);

interface VisitorsAnalyticsChartProps {
  weeklyDeviceData: {
    lastDayDesktop: number;
    lastDaysMobile: number;
    lastDaysTablet: number;
  };
  monthlyDeviceData: {
    lastDayDesktop: number;
    lastDaysMobile: number;
    lastDaysTablet: number;
  };
}

const VisitorsAnalyticsChart: React.FC<VisitorsAnalyticsChartProps> = ({
  weeklyDeviceData,
  monthlyDeviceData,
}) => {
  const [selectedPeriod, setSelectedPeriod] = useState<"monthly" | "weekly">(
    "monthly"
  );

  const deviceData =
    selectedPeriod === "monthly" ? monthlyDeviceData : weeklyDeviceData;

  console.log(deviceData);

  const labels = ["Desktop", "Tablet", "Mobile"];
  const values = [
    deviceData.lastDayDesktop,
    deviceData.lastDaysTablet,
    deviceData.lastDaysMobile,
  ];

  const totalVisitors =
    deviceData.lastDayDesktop +
    deviceData.lastDaysMobile +
    deviceData.lastDaysTablet;

  const percentages = totalVisitors
    ? [
        ((deviceData.lastDayDesktop / totalVisitors) * 100).toFixed(),
        ((deviceData.lastDaysTablet / totalVisitors) * 100).toFixed(),
        ((deviceData.lastDaysMobile / totalVisitors) * 100).toFixed(),
      ]
    : [0, 0, 0];

  const data = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: ["#3C50E0", "#6577F3", "#22C55E"],
        hoverBackgroundColor: ["#3C50E0", "#6577F3", "#22C55E"],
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
    <div className="sm:w-[500px] md:w-[50%] h-[450px] bg-white p-6 rounded-md shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">
          Visitors Analytics
        </h2>
        <Select value={selectedPeriod} onValueChange={handlePeriodChange}>
          <SelectTrigger className="w-24 text-sm font-semibold bg-transparent border-none shadow-none focus:outline-none focus:border-none focus:ring-0">
            <SelectValue>
              {selectedPeriod === "monthly" ? "Monthly" : "Weekly"}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="monthly">Monthly</SelectItem>
            <SelectItem value="weekly">Weekly</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex items-start justify-start sm:items-center sm:justify-center w-full">
        <div className="relative flex items-center justify-center  w-[300px] h-[300px]">
          <Doughnut data={data} options={options} />
        </div>
      </div>

      <div className="flex justify-between mt-4 w-full gap-6">
        {labels.map((label, index) => (
          <div key={index} className="flex items-center gap-2 w-1/3">
            <span
              className="h-3 w-3 rounded-full"
              style={{
                backgroundColor: data.datasets[0].backgroundColor[index],
              }}
            ></span>
            <div className="flex items-center justify-between w-full">
              <p className="text-sm font-medium">{label}</p>
              {/* <p className="text-sm text-gray-500">{values[index]}%</p> */}
              <p className="text-sm text-gray-500">
                {percentages[index] ? `${percentages[index]}%` : "0%"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VisitorsAnalyticsChart;
