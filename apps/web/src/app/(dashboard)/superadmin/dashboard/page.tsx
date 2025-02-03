"use client";
import React, { useEffect, useState } from "react";
import DashboardTotalCard from "./components/DashboardTotalCard";
import LoanChart from "./components/LoanChart";
import VisitorsAnalyticsChart from "./components/VisitorAnalyticsChart";
import ProfitChart from "./components/ProfitChart";
import axiosInstance from "@/lib/axiosInstance";
import axios, { AxiosResponse } from "axios";
import LoadingSpinner from "../../components/LoadingSpinner";

const Dashboard = () => {
  const [totalCount, setTotalCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 1000;
  const [deviceData, setDeviceData] = useState({
    mobile: 0,
    tablet: 0,
    desktop: 0,
  });
  const [totalVisits, setTotalVisits] = useState(0);
  const [totalInvestor, setTotalInvestor] = useState(0);
  const [totalBorrower, setTotalBorrower] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = () => {
      try{
        setLoading(true);
        axiosInstance
        .get("/admin/device")
        .then((deviceResponse) => {
          if (deviceResponse.data.success) {
            setDeviceData(deviceResponse.data.data);
          }
        })
        .catch((error) => console.error("Error fetching device data:", error));

      axiosInstance
        .get("/admin/count")
        .then((visitResponse) => {
          if (visitResponse.data.success) {
            setTotalVisits(visitResponse.data.data.totalVisits);
          }
        })
        .catch((error) => console.error("Error fetching total visits:", error));
      }catch(error){
        console.error("Error fetching stats:", error);
      }finally{
        setLoading(false);
      }
      
    };

    fetchStats();
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    fetchAllUsers(currentPage);
    fetchInvestor(currentPage);
    fetchBorrower(currentPage);
  }, [currentPage]);

  const fetchInvestor = async (page: number) => {
    setLoading(true);
    axiosInstance
      .get(`/admin/invester?page=${page}&limit=${limit}`)
      .then((response) => {
        const { totalCount } = response.data.data;
        setTotalInvestor(totalCount);
      })
      .catch((error) => console.error("Error fetching total investor:", error))
      .finally(()=>{
        setLoading(false);
      });
  };
  const fetchBorrower = async (page: number) => {
    setLoading(true);
    axiosInstance
      .get(`/admin/loan?page=${page}&limit=${limit}`)
      .then((response) => {
        const { totalCount } = response.data.data;
        setTotalBorrower(totalCount);
      })
      .catch((error) => console.error("Error fetching total borrower:", error))
      .finally(()=>{
        setLoading(false);
      });
  };

  const fetchAllUsers = async (page: number) => {
    try {
      setLoading(true);
      axiosInstance
        .get(`/admin/user?page=${page}&limit=${limit}`)
        .then((response: AxiosResponse) => {
          console.log("Response:", response.data);
          const { totalCount, users, currentPage } = response.data.data;

          if (users) {
            setTotalCount(totalCount);
            setCurrentPage(currentPage);

            console.log("User count :", totalCount);
          } else {
            setTotalCount(0);
            console.log("No User.");
          }
        });
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.error(
          "Error fetching user:",
          error.response?.data
        );
      } else {
        console.error("Unexpected error:", error);
      }
    }finally{
      setLoading(false);
    }
  };

  const totalCardData = [
    {
      id: 1,
      title: "Total Views",
      value: totalVisits,
      icon: "/eyeIcon.png",
      direction: "/upDir.png",
      point: "0.43%",
    },
    {
      id: 2,
      title: "Total Profit",
      value: 45.2,
      icon: "/profitIcon.png",
      direction: "/downDir.png",
      point: "4.35%",
    },
    {
      id: 3,
      title: "Total Opportunity",
      value: totalInvestor,
      icon: "/opportunityIcon.png",
      direction: "/upDir.png",
      point: "2.59%",
    },
    {
      id: 4,
      title: "Total Users",
      value: totalCount,
      icon: "/userIcon.png",
      direction: "/upDir.png",
      point: "0.95%",
    },
  ];

  console.log(totalVisits, deviceData, totalBorrower);

  if(loading){
    return <LoadingSpinner/>
  }

  return (
    <div className="px-2 min-h-screen">
      <h1 className="text-black text-xl font-semibold text-left">Dashboard</h1>
      <div className="my-5 gap-5 sm:gap-8 flex items-center justify-center sm:justify-start sm:items-start flex-wrap">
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
      <LoanChart loanPost={totalBorrower}/>
      <div className="flex flex-col md:flex-row w-[500px] md:w-full items-center md:items-start gap-5 my-5">
        <VisitorsAnalyticsChart deviceData={deviceData} />
        <ProfitChart />
      </div>
    </div>
  );
};

export default Dashboard;
