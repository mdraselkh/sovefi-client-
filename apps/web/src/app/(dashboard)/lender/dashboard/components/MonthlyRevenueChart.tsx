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
  Legend,
  ChartOptions,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const MonthlyRevenueChart: React.FC = () => {
  const data = {
    labels: ["2016", "2017", "2018", "2019", "2020", "2021"],
    datasets: [
      {
        label: "Monthly Revenue",
        data: [7000, 15000, 25000, 32000, 27000, 35000],
        borderColor: "#00c0ff",
        backgroundColor: "#00c0ff",
        pointBorderColor: "#00c0ff",
        pointBackgroundColor: "#fff",
        pointRadius: 3,
        borderWidth: 2,
        tension: 0.4,
      },
    ],
  };

  const options: ChartOptions<"line"> = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: false },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function (value) {
            return `$${value.toLocaleString()}`;
          },
        },
      },
    },
  };

  return <div className="w-full border rounded-xl bg-white mt-5 p-5">
   <Line data={data} options={options} />
   </div>;
};

export default MonthlyRevenueChart;
