'use client'
import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  ChartOptions,
  ChartData,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler);

const BalanceHistoryChart: React.FC = () => {
 
  const data: ChartData<"line"> = {
    labels: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan"],
    datasets: [
      {
        label: "Balance History",
        data: [200, 500, 300, 800, 250, 700, 650], 
        borderColor: "blue",
        borderWidth: 2,
        pointRadius: 0,
        fill: true,
        backgroundColor: "rgba(0, 0, 255, 0.1)",
        tension: 0.4,
      },
    ],
  };

  
  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        grid: { display: true },
      },
      y: {
        beginAtZero: true,
        grid: { color: "rgba(200, 200, 200, 0.2)" },
      },
    },
    plugins: {
      legend: { display: false },
    },
  };

  return (
    <div className="w-[600px] h-[330px] bg-white p-5 border rounded-lg shadow-md">
      <h3 className="text-lg font-semibold text-text-darkblue mb-2">Balance History</h3>
      <div className="w-full py-4  h-[250px]">
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default BalanceHistoryChart;
