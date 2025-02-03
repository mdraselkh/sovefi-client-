"use client";
import React, { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
  TooltipItem,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

interface LoanProps{
  loanPost:number;
}

const LoanChart: React.FC<LoanProps> = ({loanPost}) => {
  const [activeTab, setActiveTab] = useState<"day" | "week" | "month">("day");
  console.log(loanPost);

  const chartData = {
    day: {
      labels: ["Jan 3", "Jan 4", "Jan 5", "Jan 6", "Jan 7", "Jan 8", "Jan 9"],
      datasets: [
        {
          label: "Loans Posted",
          data: [10, 20, 15, 30, 10, 5, 8],
          fill: true,
          backgroundColor: "rgba(54, 162, 235, 0.4)",
          borderColor: "rgba(54, 162, 235, 1)",
          pointBorderColor: "rgba(54, 162, 235, 1)",
          pointBackgroundColor: "#fff",
          pointRadius: 6, 
          pointHoverRadius: 8,
          pointBorderWidth: 3, 
          pointHoverBorderWidth: 3,
        },
      ],
    },
    week: {
      labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
      datasets: [
        {
          label: "Loans Posted",
          data: [40, 50, 25, 30],
          fill: true,
          backgroundColor: "rgba(54, 162, 235, 0.4)",
          borderColor: "rgba(54, 162, 235, 1)",
          pointBorderColor: "rgba(54, 162, 235, 1)",
          pointBackgroundColor: "#fff",
          pointRadius: 6, 
          pointHoverRadius: 8,
          pointBorderWidth: 3, 
          pointHoverBorderWidth: 3,
        },
      ],
    },
    month: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
      datasets: [
        {
          label: "Loans Posted",
          data: [30, 60, 55, 80, 45, 95, 70],
          fill: true,
          backgroundColor: "rgba(54, 162, 235, 0.4)",
          borderColor: "rgba(54, 162, 235, 1)",
          pointBorderColor: "rgba(54, 162, 235, 1)",
          pointBackgroundColor: "#fff",
          pointRadius: 6, 
          pointHoverRadius: 8,
          pointBorderWidth: 3, 
          pointHoverBorderWidth: 3,
        },
      ],
    },
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top" as const,
      },
      tooltip: {
        callbacks: {
          label: (tooltipItem: TooltipItem<"line">) => {
            const value = tooltipItem.raw as number; // Cast `raw` to number
            return ` ${value} Loans`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: true,
          color: "rgba(200, 200, 200, 1.0)",
        },
      },
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          stepSize: 20,
        },
        grid: {
          drawBorder: false,
          color: "rgba(200, 200, 200, 1.0)",
        },
      },
    },
  };

  return (
    <div className="w-[500px] md:w-11/12 md:h-[500px] pb-14 pt-6 px-5 bg-white rounded shadow-md">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Loan Posted
        </h2>
        <div className="flex items-center gap-3 bg-[#E2E8F0] rounded-md p-2">
          {["day", "week", "month"].map((tab) => (
            <button
              key={tab}
              className={`px-3 py-1 rounded-md ${
                activeTab === tab ? "bg-white text-black" : "text-black "
              }`}
              onClick={() => setActiveTab(tab as "day" | "week" | "month")}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div className="h-full px-2 sm:px-10">

      <Line data={chartData[activeTab]} options={options} />
      </div>
    </div>
  );
};

export default LoanChart;
