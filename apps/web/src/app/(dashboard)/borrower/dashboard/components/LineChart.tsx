'use client'
import React from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement, Tooltip } from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip);

const data = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  datasets: [
    {
      label: "Revenue",
      data: [30, 25, 50, 80, 45, 40, 50, 55, 45, 60, 75, 95],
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
  maintainAspectRatio: false,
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

const LineChart = () => {
  return (
    <div style={{ height: "300px" }}>
      <Line data={data} options={options} />
    </div>
  );
};

export default LineChart;