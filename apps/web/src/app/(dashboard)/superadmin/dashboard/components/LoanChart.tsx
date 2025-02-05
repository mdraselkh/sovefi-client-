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

interface LoanData {
  labels: string[];
  data: number[];
}

interface LoanProps {
  dayLoanCount: LoanData;
  weekLoanCount: LoanData;
  monthLoanCount: LoanData;
}

const LoanChart: React.FC<LoanProps> = ({
  dayLoanCount,
  weekLoanCount,
  monthLoanCount,
}) => {
  const [activeTab, setActiveTab] = useState<"day" | "week" | "month">("day");

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = {
      month: "short",
      day: "2-digit",
    };
    return date.toLocaleDateString("en-US", options);
  };

  const transformWeeklyData = (
    labels: string[],
    data: number[]
  ): { labels: string[]; data: number[] } => {
    const weeklyLabels: string[] = [];
    const weeklyData: number[] = [];

    for (let i = 0; i < labels.length; i += 7) {
      const weekNumber = Math.floor(i / 7) + 1;
      weeklyLabels.push(`Week ${weekNumber}`);

      const weekData = data.slice(i, i + 7).reduce((sum, val) => sum + val, 0);
      weeklyData.push(weekData);
    }

    return {
      labels: weeklyLabels,
      data: weeklyData,
    };
  };

  const transformedWeekLoanCount = transformWeeklyData(
    weekLoanCount.labels,
    weekLoanCount.data
  );

  const formatMonth = (dateString: string): string => {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = { month: "short" };
    return date.toLocaleDateString("en-US", options);
  };

  const transformMonthlyData = (
    labels: string[],
    data: number[]
  ): { labels: string[]; data: number[] } => {
    const monthlyLabels: string[] = [];
    const monthlyData: number[] = [];

    let currentMonth = "";
    let monthDataSum = 0;

    for (let i = 0; i < labels.length; i++) {
      const month = formatMonth(labels[i]);

      if (month !== currentMonth) {
        if (currentMonth) {
          monthlyLabels.push(currentMonth);
          monthlyData.push(monthDataSum);
        }
        currentMonth = month;
        monthDataSum = 0;
      }

      monthDataSum += data[i];
    }

    if (currentMonth) {
      monthlyLabels.push(currentMonth);
      monthlyData.push(monthDataSum);
    }

    return {
      labels: monthlyLabels,
      data: monthlyData,
    };
  };

  const transformedMonthLoanCount = transformMonthlyData(
    monthLoanCount.labels,
    monthLoanCount.data
  );

  console.log(dayLoanCount, weekLoanCount, monthLoanCount);

  const chartData = {
    day: {
      labels: dayLoanCount.labels.map(formatDate),
      datasets: [
        {
          label: "Loans Posted",
          data: dayLoanCount.data,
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
      labels: transformedWeekLoanCount.labels,
      datasets: [
        {
          label: "Loans Posted",
          data: transformedWeekLoanCount.data,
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
      labels: transformedMonthLoanCount.labels,
      datasets: [
        {
          label: "Loans Posted",
          data: transformedMonthLoanCount.data,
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
        enabled: true,
        callbacks: {
          label: (tooltipItem: TooltipItem<"line">) => {
            const value = tooltipItem.raw as number;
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
    <div className="sm:w-[500px] md:w-11/12 md:h-[500px] pb-14 pt-6 px-2 sm:px-5 bg-white rounded shadow-md">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Loan Posted
        </h2>
        <div className="flex items-center sm:gap-3 bg-[#E2E8F0] rounded-md p-1 sm:p-2">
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
      <div className="h-[300px] sm:h-full px-2 sm:px-10">
        <Line data={chartData[activeTab]} options={options} />
      </div>
    </div>
  );
};

export default LoanChart;
