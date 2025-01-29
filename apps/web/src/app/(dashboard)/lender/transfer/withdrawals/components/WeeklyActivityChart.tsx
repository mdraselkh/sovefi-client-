'use client'
import React from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const WeeklyActivityChart = () => {
  const data = {
    labels: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"],
    datasets: [
      {
        label: "Deposit",
        data: [500, 300, 320, 450, 100, 280, 350],
        backgroundColor: "#00C7E6",
      },
      {
        label: "Withdraw",
        data: [400, 250, 290, 500, 150, 370, 400],
        backgroundColor: "#0000FF",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      // legend: {
      //   position: "top", 
      // },
      title: {
        display: false,
        text: "Weekly Activity",
      },
    },
  };

  return (
    <div className="bg-white rounded-xl border px-2 py-2">
      <p className="px-2 text-text-graylight">Weekly Activity</p>

    <div style={{ width: "560px", margin: "auto" }}>
      <Bar data={data} options={options} />
    </div>
    </div>
  );
};

export default WeeklyActivityChart;