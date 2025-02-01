'use client'
import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";


ChartJS.register(ArcElement, Tooltip, Legend);

const ExpenseStatistics: React.FC = () => {
  
  const data = {
    labels: ["Entertainment", "Bill Expense", "Others", "Investment"],
    datasets: [
      {
        data: [30, 15, 35, 20],
        backgroundColor: ["#1f2937","#f97316" , "#2563eb", "#ec4899"], 
        hoverBackgroundColor: ["#374151","#ea580c" , "#1d4ed8", "#db2777"],
        borderWidth: 2,
        borderColor: "#ffffff",
      },
    ],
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
  };

  return (
    <div className="w-[320px] h-[330px] bg-white p-4 border rounded-lg shadow-md flex flex-col items-center relative">
      <h3 className="text-lg text-left w-full font-semibold text-text-darkblue  mb-4">Expense Statistics</h3>

      
      <div className="absolute top-1/3 right-[30px] text-xs font-semibold text-white bg-gray-800 px-2 py-1 rounded-md">
        30% Entertainment
      </div>
      <div className="absolute bottom-[80px] right-[20px] text-xs font-semibold text-white bg-orange-500 px-2 py-1 rounded-md">
        15% Bill Expense
      </div>
      <div className="absolute top-[80px] left-[40px] text-xs font-semibold text-white bg-pink-500 px-2 py-1 rounded-md">
        20% Investment
      </div>
      <div className="absolute bottom-[80px] left-[40px] text-xs font-semibold text-white bg-blue-600 px-2 py-1 rounded-md">
        35% Others
      </div>

      <div className="w-56 h-56">
        <Pie data={data} options={options} />
      </div>
    </div>
  );
};

export default ExpenseStatistics;
