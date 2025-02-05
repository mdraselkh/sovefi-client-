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
  const [weeklyDeviceData, setWeeklyDeviceData] = useState({
    lastDayDesktop: 0,
    lastDaysMobile: 0,
    lastDaysTablet: 0,
  });
  const [monthlyDeviceData, setMonthlyDeviceData] = useState({
    lastDayDesktop: 0,
    lastDaysMobile: 0,
    lastDaysTablet: 0,
  });
  const [totalVisits, setTotalVisits] = useState(0);
  const [totalInvestor, setTotalInvestor] = useState(0);
  const [dayLoanCount, setDayLoanCount] = useState({
    labels: [],
    data: [],
  });
  const [weekLoanCount, setWeekLoanCount] = useState({
    labels: [],
    data: [],
  });
  const [monthLoanCount, setMonthLoanCount] = useState({
    labels: [],
    data: [],
  });
  const [loading, setLoading] = useState(true);

  const weekly = 7;
  const monthly = 30;

  useEffect(() => {
    const fetchStats = () => {
      try {
        setLoading(true);
        axiosInstance
          .get(`/admin/device/${weekly}`)
          .then((deviceResponse) => {
            if (deviceResponse.data.success) {
              setWeeklyDeviceData(deviceResponse.data.data);
            }
          })
          .catch((error) =>
            console.error("Error fetching wwekly device data:", error)
          );

        axiosInstance
          .get(`/admin/device/${monthly}`)
          .then((deviceResponse) => {
            if (deviceResponse.data.success) {
              setMonthlyDeviceData(deviceResponse.data.data);
            }
          })
          .catch((error) =>
            console.error("Error fetching monthly device data:", error)
          );

        axiosInstance
          .get("/admin/count")
          .then((visitResponse) => {
            if (visitResponse.data.success) {
              setTotalVisits(visitResponse.data.data.totalVisits);
            }
          })
          .catch((error) =>
            console.error("Error fetching total visits:", error)
          );
      } catch (error) {
        console.error("Error fetching stats:", error);
      } finally {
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
    fetchBorrower();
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
      .finally(() => {
        setLoading(false);
      });
  };

  const day = 7;
  const week = 28;
  const month = 180;
  const fetchBorrower = async () => {
    try {
    setLoading(true);
    axiosInstance
      .get(`/admin/loancount?date=${day}`)
      .then((response) => {
        console.log(response.data);
        // const { totalCount } = response.data.data;
        setDayLoanCount({
          
            labels: response.data.data.day.labels,
            data: response.data.data.day.data
          
        });
      })
      .catch((error) => console.error("Error fetching total day loan post:", error));

      axiosInstance
      .get(`/admin/loancount?date=${week}`)
      .then((response) => {
        console.log(response.data);
        // const { totalCount } = response.data.data;
        setWeekLoanCount({
          
            labels: response.data.data.day.labels,
            data: response.data.data.day.data
          
        });
      })
      .catch((error) => console.error("Error fetching total week loan post:", error));

      axiosInstance
      .get(`/admin/loancount?date=${month}`)
      .then((response) => {
        console.log(response.data);
        // const { totalCount } = response.data.data;
        setMonthLoanCount({
          
            labels: response.data.data.day.labels,
            data: response.data.data.day.data
          
        });
      })
      .catch((error) => console.error("Error fetching total day loan post:", error));
    } catch (error) {
      console.error("Error fetching loan post:", error);
    } finally {
      setLoading(false);
    }
  };

  console.log(dayLoanCount);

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
        console.error("Error fetching user:", error.response?.data);
      } else {
        console.error("Unexpected error:", error);
      }
    } finally {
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

  console.log(weeklyDeviceData);
  console.log(monthlyDeviceData);

  if (loading) {
    return <LoadingSpinner />;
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
      <LoanChart dayLoanCount={dayLoanCount} weekLoanCount={weekLoanCount} monthLoanCount={monthLoanCount} />
      <div className="flex flex-col md:flex-row w-[500px] md:w-full items-center md:items-start gap-5 my-5">
        <VisitorsAnalyticsChart
          weeklyDeviceData={weeklyDeviceData}
          monthlyDeviceData={monthlyDeviceData}
        />
        <ProfitChart />
      </div>
    </div>
  );
};

export default Dashboard;
