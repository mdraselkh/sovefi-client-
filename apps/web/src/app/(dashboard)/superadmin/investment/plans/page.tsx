"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import BasicPlan from "./components/BasicPlan";
import SilverPlan from "./components/SilverPlan";
import GoldPlan from "./components/GoldPlan";
import DiamondPlan from "./components/Diamond";
import PlatinumPlan from "./components/Platinum";
import axiosInstance from "@/lib/axiosInstance";
import axios, { AxiosResponse } from "axios";
import { toast } from "sonner";
import { InvestmentJoinedData } from "@/types/planType";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Calendar1Icon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import LoadingSpinner from "@/app/(dashboard)/components/LoadingSpinner";

const Page = () => {
  const [activeTab, setActiveTab] = useState<string>("basic-plan");
  const [approvedData, setApprovedData] = useState<InvestmentJoinedData[]>([]);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  // const [totalCount, setTotalCount] = useState(1);
  const limit = 10;
  const [loading, setLoading] = useState(true);

  const [searchData, setSearchData] = useState<string>("");
  const [filterData, setFilterData] = useState<string | null>(null);

  const [date, setDate] = React.useState<Date>();

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchData(e.target.value);
  };

  const handleDateFilter = (selectedDate: Date | undefined) => {
    if (selectedDate) {
      setDate(selectedDate);
      setFilterData(format(selectedDate, "yyyy-MM-dd"));
    } else {
      setDate(undefined);
      setFilterData(null);
    }
  };

  useEffect(() => {
    fetchApprovedInvesment(currentPage);
  }, [currentPage, searchData, filterData, activeTab]);

  const planName = activeTab
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const fetchApprovedInvesment = async (page: number) => {
    try {
      setLoading(true);

      const params: Record<string, string> = {
        page: String(page),
        limit: String(limit),
      };

      if (filterData) {
        params.date = filterData;
      }

      if (searchData) {
        params.search = searchData;
      }
      if (planName) {
        params.planName = planName;
      }

      const queryString = new URLSearchParams(params).toString();

      axiosInstance
        .get(`/admin/invester?${queryString}`)
        .then((response: AxiosResponse) => {
          console.log("Response:", response.data);
          const { totalPages, currentPage, invester } = response.data.data;
          const investorApprovedData = invester.filter(
            (p: { status: string }) => p.status === "Approved"
          );

          console.log("Filtered Approved Data:", investorApprovedData);

          if (investorApprovedData) {
            // setTotalCount(totalCount);
            setTotalPages(totalPages);
            setCurrentPage(currentPage);
            setApprovedData(investorApprovedData);
            toast.success(`Invesment Plans Data fetched successfully!`);
          } else {
            setApprovedData([]);
            toast.error(`No Investment Plans Data Found.`);
          }
        });
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.error(
          "Error fetching approved investment data:",
          error.response?.data || error.message
        );
        toast.error(
          error.response?.data?.message ||
            error.message ||
            "Failed to fetch investment plan list."
        );
      } else {
        console.error("Unexpected error:", error);
      }
    } finally {
      setLoading(false);
    }
  };

  console.log(approvedData);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="bg-white p-4 md:p-10 rounded-xl">
      <h1 className="text-black text-xl font-semibold text-left">
        Manage Plans
      </h1>

      <div className="flex items-center flex-wrap  w-full justify-between mt-5">
        <div className="flex items-center gap-5">
          <button
            onClick={() => setActiveTab("basic-plan")}
            className={`text-lg font-medium ${
              activeTab === "basic-plan" ? "text-[#2563EB]" : "text-black"
            }`}
          >
            Basic
          </button>
          <button
            onClick={() => setActiveTab("silver-plan")}
            className={`text-lg font-medium ${
              activeTab === "silver-plan" ? "text-[#2563EB]" : "text-black"
            }`}
          >
            Silver
          </button>
          <button
            onClick={() => setActiveTab("gold-plan")}
            className={`text-lg font-medium ${
              activeTab === "gold-plan" ? "text-[#2563EB]" : "text-black"
            }`}
          >
            Gold
          </button>
          <button
            onClick={() => setActiveTab("diamond-plan")}
            className={`text-lg font-medium ${
              activeTab === "diamond-plan" ? "text-[#2563EB]" : "text-black"
            }`}
          >
            Diamond
          </button>
          <button
            onClick={() => setActiveTab("platinum-plan")}
            className={`text-lg font-medium ${
              activeTab === "platinum-plan" ? "text-[#2563EB]" : "text-black"
            }`}
          >
            Platinum
          </button>
        </div>

        <div className="flex items-center flex-wrap mt-4 lg:mt-0 gap-3">
          {/* Search */}
          <div className="flex items-center gap-3 px-3 py-2 border rounded-md">
            <Image src="/search.png" alt="search icon" width={20} height={20} />
            <input
              id="search"
              name="search"
              type="text"
              placeholder="Search"
              className="bg-transparent focus:outline-none text-black"
              value={searchData}
              onChange={handleSearch}
            />
          </div>

          <div className="flex flex-col items-start gap-3 ">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn(
                    "w-[240px] justify-start text-left font-normal",
                    !date && "text-muted-foreground"
                  )}
                >
                  <Calendar1Icon />
                  {date ? format(date, "PPP") : <span>Filter By Date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={handleDateFilter}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </div>

      <div>
        {activeTab === "basic-plan" && approvedData.length > 0 && (
          <BasicPlan
            approvedData={approvedData}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            totalPages={totalPages}
            setApprovedData={setApprovedData}
          />
        )}
        {activeTab === "basic-plan" && approvedData.length === 0 && (
          <div>
            <div className="overflow-x-auto mt-10 border rounded-xl border-[#64748B]">
              <table className="min-w-full table-auto">
                <thead>
                  <tr className="bg-gray-100 shadow-md border-b border-gray-200 text-[#64748B] text-base md:text-lg">
                    <th className="md:px-4 md:py-6 p-2  text-left">Username</th>
                    <th className="md:px-4 md:py-6 p-2  text-left">Phone</th>
                    <th className="md:px-4 md:py-6 p-2  text-left">Plan Name</th>
                    <th className="md:px-4 md:py-6 p-2  text-left">Date Joined</th>
                    <th className="md:px-4 md:py-6 p-2  text-left">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-gray-500">
                      No basic plan data found.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <Pagination>
              <PaginationContent className="mt-8">
                {/* Previous Page Button */}
                <PaginationItem>
                  <PaginationPrevious
                    href="#"
                    onClick={() =>
                      currentPage > 1 && setCurrentPage(currentPage - 1)
                    }
                    className={`cursor-pointer ${currentPage === 1 ? "opacity-45 cursor-not-allowed" : "cursor-pointer"} `}
                  >
                    Prev
                  </PaginationPrevious>
                </PaginationItem>

                {Array.from({ length: totalPages }, (_, index) => (
                  <PaginationItem key={index + 1}>
                    <PaginationLink
                      href="#"
                      onClick={() => setCurrentPage(index + 1)}
                      className={`cursor-pointer ${currentPage === index + 1 ? "text-blue-500 p-2 border" : ""}`}
                    >
                      {index + 1}
                    </PaginationLink>
                  </PaginationItem>
                ))}

                <PaginationItem>
                  <PaginationNext
                    href="#"
                    onClick={() =>
                      currentPage < totalPages &&
                      setCurrentPage(currentPage + 1)
                    }
                    className={` ${currentPage === totalPages ? "opacity-45 cursor-not-allowed" : "cursor-pointer"} `}
                  >
                    Next
                  </PaginationNext>
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        )}

        {activeTab === "silver-plan" && (
          <SilverPlan
            approvedData={approvedData}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            totalPages={totalPages}
            setApprovedData={setApprovedData}
          />
        )}
        {activeTab === "gold-plan" && (
          <GoldPlan
            approvedData={approvedData}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            totalPages={totalPages}
            setApprovedData={setApprovedData}
          />
        )}
        {activeTab === "diamond-plan" && (
          <DiamondPlan
            approvedData={approvedData}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            totalPages={totalPages}
            setApprovedData={setApprovedData}
          />
        )}
        {activeTab === "platinum-plan" && (
          <PlatinumPlan
            approvedData={approvedData}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            totalPages={totalPages}
            setApprovedData={setApprovedData}
          />
        )}
      </div>
    </div>
  );
};

export default Page;
