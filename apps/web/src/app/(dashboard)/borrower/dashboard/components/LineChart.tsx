'use client'
import React from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement, Tooltip } from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip);

const yearlyData = {
  labels: ["2020", "2021", "2022", "2023"],
  datasets: [
    {
      label: "Revenue",
      data: [300, 400, 500, 600],
      borderColor: "#22c55e",
      backgroundColor: "transparent",
      fill: true,
      tension: 0.4,
      pointBorderColor: "#22c55e",
      pointBackgroundColor: "#fff",
      pointBorderWidth: 2,
      pointRadius: 5,
    },
  ],
};

const monthlyData = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  datasets: [
    {
      label: "Revenue",
      data: [30, 25, 50, 80, 45, 40, 50, 55, 45, 60, 75, 95], // Monthly data
      borderColor: "#22c55e",
      backgroundColor: "rgba(34, 197, 94, 0.2)",
      fill: true,
      tension: 0.4,
      pointBorderColor: "#22c55e",
      pointBackgroundColor: "#fff",
      pointBorderWidth: 2,
      pointRadius: 5,
    },
  ],
};

const options = {
  responsive: true,
  maintainAspectRatio: false, // Allow the chart to fill the parent container
  scales: {
    x: {
      grid: { display: false },
    },
    y: {
      beginAtZero: true,
      grid: { color: "#e5e7eb" },
    },
  },
  plugins: {
    tooltip: {
      enabled: true,
    },
  },
  elements: {
    line: {
      borderWidth: 2,
    },
    point: {
      radius: 5,
    },
  },
};

const LineChart = ({ sortOption }: { sortOption: string }) => {
  const currentData = sortOption === "yearly" ? yearlyData : monthlyData;
  return (
    <div style={{ width: "100%", position: "relative", paddingBottom: "30%" }}>
     
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}>
        <Line data={currentData} options={options} />
      </div>
    </div>
  );
};

export default LineChart;
