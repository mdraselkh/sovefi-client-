import React from "react";
import DashboardTotalCard from "./components/DashboardTotalCard";
import LoanChart from "./components/LoanChart";
import VisitorsAnalyticsChart from "./components/VisitorAnalyticsChart";
import ProfitChart from "./components/ProfitChart";

const Dashboard = () => {
  const totalCardData = [
    {
      id: 1,
      title: "Total Views",
      value: "3.456K",
      icon: "/eyeIcon.png",
      direction: "/upDir.png",
      point: "0.43%",
    },
    {
      id: 2,
      title: "Total Profit",
      value: "$45.2K",
      icon: "/profitIcon.png",
      direction: "/downDir.png",
      point: "4.35%",
    },
    {
      id: 3,
      title: "Total Opportunity",
      value: "2,450",
      icon: "/opportunityIcon.png",
      direction: "/upDir.png",
      point: "2.59%",
    },
    {
      id: 4,
      title: "Total Users",
      value: "3,456",
      icon: "/userIcon.png",
      direction: "/upDir.png",
      point: "0.95%",
    },
  ];

  return (
    <div className="px-2">
      <h1 className="text-black text-xl font-semibold text-left">Dashboard</h1>
      <div className="my-5 flex items-start gap-8 flex-wrap">
        {totalCardData.map((item) => (
          <div key={item.id}>
            <DashboardTotalCard
              title={item.title}
              value={item.value}
              icon={item.icon}
              direction={item.direction}
              point={item.point}
            />
          </div>
        ))}
      </div>
      <LoanChart/>
      <div className="flex flex-col md:flex-row w-full items-center md:items-start gap-5 my-5">
        <VisitorsAnalyticsChart/>
        <ProfitChart/>

      </div>
    </div>
  );
};

export default Dashboard;
