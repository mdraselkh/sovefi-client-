"use client";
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

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const YearlyInvestmentChart: React.FC = () => {
  const data = {
    labels: ["2016", "2017", "2018", "2019", "2020", "2021"],
    datasets: [
      {
        label: "Yearly Investment",
        data: [5000, 22000, 17000, 35000, 20000, 27000],
        borderColor: "#f5a623",
        backgroundColor: "#f5a623",
        pointBorderColor: "#f5a623",
        pointBackgroundColor: "#fff",
        pointRadius: 5,
        borderWidth: 2,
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
    <Line data={data} options={options} />;
  </div>;
};

export default YearlyInvestmentChart;
