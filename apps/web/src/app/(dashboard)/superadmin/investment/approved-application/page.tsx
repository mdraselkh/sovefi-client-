"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import axiosInstance from "@/lib/axiosInstance";
import axios, { AxiosResponse } from "axios";
import { toast } from "sonner";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Modal } from "@/components/ui/Modal";
import ViewInvestmentModal from "../components/ViewInvestmentModel";
import LoadingSpinner from "@/app/(dashboard)/components/LoadingSpinner";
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

interface ApprovedData {
  id: number;
  fullName: string;
  streetAddress: string;
  phone: string;
  email: string;
  status: string;
  city: string;
  updatedAt?: string;
  createdAt?: string;
  price?: number;
  state?: string;
  zipCode?: number;
  planName?: string;
}

const Page = () => {
  const [approvedData, setApprovedData] = useState<ApprovedData[]>([]);
  const [selectedData, setSelectedData] = useState<ApprovedData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  // const [totalCount, setTotalCount] = useState(1);
  const [loading, setLoading] = useState(true);
  const limit = 10;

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
  }, [currentPage, searchData, filterData]);

  const status = "Approved";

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
      if (status) {
        params.status = status;
      }

      const queryString = new URLSearchParams(params).toString();

      axiosInstance
        .get(`/admin/invester?${queryString}`)
        .then((response: AxiosResponse) => {
          console.log("Response:", response.data);
          const { totalPages, currentPage, invester } = response.data.data;

          if (invester) {
            // setTotalCount(totalCount);
            setTotalPages(totalPages);
            setCurrentPage(currentPage);
            setApprovedData(invester);
            toast.success("Approved Data fetched successfully!");
          } else {
            setApprovedData([]);
            toast.error("No Approved Data Found.");
          }
        });
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.error(
          "Error fetching approved data:",
          error.response?.data || error.message
        );
        toast.error(
          error.response?.data?.message ||
            error.message ||
            "Failed to fetch approved list."
        );
      } else {
        console.error("Unexpected error:", error);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: number, newStatus: string) => {
    try {
      axiosInstance
        .put(`/admin/invester/${id}`, { status: newStatus })
        .then(() => {
          // setApprovedData((prevData) =>
          //   prevData.map((user) =>
          //     user.id === id ? { ...user, status: newStatus } : user
          //   )
          // );
          setApprovedData((prevData) =>
            prevData.filter((user) => user.id !== id)
          );
          toast.success(`Status updated to ${newStatus}`);
        });
    } catch (error) {
      console.error("Failed to update status.", error);
    }
  };

  const handleView = (id: number) => {
    const planData = approvedData.find((item) => item.id === id);
    if (planData) {
      setSelectedData(planData);
      setIsModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedData(null);
  };

  const handleDelete = (id: number) => {
    axiosInstance
      .delete(`/admin/invester/${id}`)
      .then((response) => {
        console.log("Delete successful:", response.data);
        toast.success("User deleted successfully!");

        setApprovedData((prevData) =>
          prevData.filter((user) => user.id !== id)
        );
      })
      .catch((error) => {
        console.error("Delete failed:", error);
        toast.error("Failed to delete user.");
      });
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <>
      <div className=" bg-white p-4 md:p-10  rounded-xl ">
        <h1 className="text-black text-xl font-semibold text-left">
          Approved Application
        </h1>
        <div className="flex flex-wrap mt-5 lg:mt-0 items-center justify-end gap-3">
          {/* Search */}
          <div className="flex items-center gap-3 px-3 py-3 border rounded-md">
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

        <div className="overflow-x-auto mt-10 border rounded-xl border-[#64748B]">
          <table className="min-w-full table-auto ">
            <thead>
              <tr className="bg-white  shadow-md border-b border-gray-50 w-full text-[#64748B] text-base md:text-lg ">
                <th className="md:px-4 md:py-6 p-2  text-left">Name</th>
                <th className="md:px-4 md:py-6 p-2  text-left">Address</th>
                <th className="md:px-4 md:py-6 p-2  text-left">Contact</th>
                <th className="md:px-4 md:py-6 p-2  text-left">Plan Type</th>
                <th className="md:px-4 md:py-6 p-2  text-left">Status</th>
                <th className="md:px-4 md:py-6 p-2  text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {approvedData.length > 0 ? (
                approvedData.map((item) => (
                  <tr key={item.id} className="border-b">
                    <td className="md:px-4 md:py-6 p-2 text-sm md:text-base">
                      <div className="flex flex-col items-start gap-2">
                        <p className="font-semibold text-[#020817]">
                          {item.fullName}
                        </p>
                        <p className="text-[#64748B]">{item.email}</p>
                      </div>
                    </td>
                    <td className="md:px-4 md:py-6 p-2 text-sm md:text-base">
                      {item.city},{item.streetAddress}
                    </td>
                    <td className="md:px-4 md:py-6 p-2 text-sm md:text-base text-[#020817] font-semibold">
                      <p>{item.phone}</p>
                    </td>
                    <td className="md:px-4 md:py-6 p-2 text-sm md:text-base text-nowrap text-[#020817] font-semibold">
                      <p>{item.planName}</p>
                    </td>

                    <td className="md:px-4 md:py-6 p-2 text-sm md:text-base">
                      <span
                        className={`px-4 py-1 font-semibold rounded-r-full rounded-l-full ${
                          item.status === "Approved"
                            ? "bg-[#DBEFE2] text-[#26AF4A]"
                            : item.status === "Pending"
                              ? "bg-[#FEF3C7] text-[#D97706]"
                              : item.status === "Rejected"
                                ? "bg-[#FEE2E2] text-[#DC2626]"
                                : "bg-gray-200 text-gray-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="md:px-4 md:py-6 p-2 text-sm md:text-base flex gap-3 min-w-[180px]">
                      {/* <button onClick={() => handleEdit(item.id)}>
                      <Image src="/edit.svg" alt="edit" width={20} height={20} />
                    </button> */}
                      <Select
                        value={item.status}
                        onValueChange={(value: string) =>
                          handleStatusChange(item.id, value)
                        }
                      >
                        <SelectTrigger className="w-28 text-sm font-semibold bg-transparent border-none shadow-none focus:outline-none focus:border-none focus:ring-0">
                          <SelectValue>{item.status}</SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Approved">Approved</SelectItem>
                          <SelectItem value="Pending">Pending</SelectItem>
                          <SelectItem value="Rejected">Rejected</SelectItem>
                        </SelectContent>
                      </Select>
                      <button onClick={() => handleView(item.id)}>
                        <Image
                          src="/view.svg"
                          alt="edit"
                          width={20}
                          height={20}
                        />
                      </button>
                      <button onClick={() => handleDelete(item.id)}>
                        <Image
                          src="/delete.svg"
                          alt="edit"
                          width={20}
                          height={20}
                        />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-gray-500">
                    No approved invesment found.
                  </td>
                </tr>
              )}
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
                  currentPage < totalPages && setCurrentPage(currentPage + 1)
                }
                className={` ${currentPage === totalPages ? "opacity-45 cursor-not-allowed" : "cursor-pointer"} `}
              >
                Next
              </PaginationNext>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Investment Info"
      >
        {selectedData && <ViewInvestmentModal selectedData={selectedData} />}
      </Modal>
    </>
  );
};

export default Page;
