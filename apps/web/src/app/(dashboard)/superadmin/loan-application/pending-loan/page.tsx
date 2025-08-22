"use client";
import { RootState } from "@/redux/store";
import axiosInstance from "@/lib/axiosInstance";
import axios, { AxiosResponse } from "axios";
import Image from "next/image";
import { useSelector } from "react-redux";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Modal } from "@/components/ui/Modal";
import ViewModal from "../approved-loan/components/ViewModal";
import LoadingSpinner from "@/app/(dashboard)/components/LoadingSpinner";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Calendar1Icon, CircleX } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface Loan {
  id: number;
  applicationType: string;
  createdAt: string;
  personalInfo: {
    fullName: string;
  };
  amount: number;
  status: string;
}

interface LoanDetails {
  id: number;
  amount: number;
  interest: number;
  paymentMethod: string;
  applicationType: string;
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    streetAddress: string;
    dateOfBirth: string;
    maritalStatus: string;
    occupation: string;
    presentEmployer: string;
    yearlyIncome: number;
    monthlyIncome: number;
    zipCode: string;
    livedInAddress: string;
  };
  purpose: string;
  securityInfo: {
    collateralDescription: string;
    collateralType: string;
    estimatedValue: number;
    guarantorsContact: string;
    guarantorsName: string;
    guarantorsRelationship: string;
  };
  status: string;
  term: string;
  createdAt: string;
  hearAboutUs: string;
  loanId: number;
  userId: number;
}

const Page = () => {
  const user = useSelector((state: RootState) => state.user.user);
  const isAuthenticated = useSelector(
    (state: RootState) => state.user.isAuthenticated
  );

  const [selectedLoan, setSelectedLoan] = useState<LoanDetails | null>(null);
  const [allLoanData, setAllLoanData] = useState<LoanDetails[]>([]);

  const [isModalOpen, setIsModalOpen] = useState(false);

  console.log(isAuthenticated, user);

  const [pendingLoanData, setPendingLoanData] = useState<{
    loans: Loan[];
    totalPages: number;
  }>({
    loans: [],
    totalPages: 1,
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10;
  const status = "Pending";
  const [loading, setLoading] = useState(true);

  const [searchData, setSearchData] = useState<string>("");
  const [filterData, setFilterData] = useState<string | null>(null);

  const [date, setDate] = React.useState<Date>();
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);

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
    fetchPendingLoan(currentPage);
  }, [currentPage, searchData, filterData]);

  const fetchPendingLoan = async (page: number) => {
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
        .get(`/admin/loan?${queryString}`)
        .then((response: AxiosResponse) => {
          console.log("Response:", response.data);
          const data = response.data.data;
          if (data?.loans && Array.isArray(data.loans)) {
            setTotalPages(data.totalPages || 1);
            setCurrentPage(data.currentPage || 1);
            setAllLoanData(data.loans);
            setPendingLoanData({
              loans: data.loans,
              totalPages: data.totalPages || 1,
            });
            toast.success("Pending loans fetched successfully!");
          } else {
            setPendingLoanData({ loans: [], totalPages: 1 });
            toast.error("Invalid response format.");
          }
        });
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.error(
          "Error fetching approved loans:",
          error.response?.data || error.message
        );
        toast.error(
          error.response?.data?.message ||
            error.message ||
            "Failed to fetch approved loans."
        );
      } else {
        console.error("Unexpected error:", error);
      }
    } finally {
      setLoading(false);
    }
  };

  console.log(pendingLoanData);

  const handleStatusChange = async (id: number, newStatus: string) => {
    try {
      if (newStatus === "Rejected") {
        setIsRejectModalOpen(true);
      }

      axiosInstance
        .put(`/admin/loanstatus/${id}`, { status: newStatus })
        .then(() => {
          setPendingLoanData((prevData) => {
            const updatedLoans = prevData.loans.filter(
              (loan) => loan.id !== id
            );
            toast.success(`Status updated to ${newStatus}`);
            return {
              ...prevData,
              loans: updatedLoans,
            };
          });
        });
    } catch (error) {
      console.error("Failed to update status.", error);
    }
  };

  const handleView = (id: number) => {
    const loan = allLoanData.find((loan) => loan.id === id);
    if (loan) {
      setSelectedLoan(loan);
      setIsModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedLoan(null);
  };

  const handleDelete = async (id: number) => {
    try {
      axiosInstance
        .delete(`/admin/loan/${id}`)
        .then(() => {
          setPendingLoanData((prevData) => {
            const updatedLoans = prevData.loans.filter(
              (loan) => loan.id !== id
            );
            toast.success("Pending Loan deleted successfully!");
            return {
              ...prevData,
              loans: updatedLoans,
            };
          });
        })
        .catch((error) => {
          console.error("Failed to delete loan:", error);
          toast.error("Failed to delete loan.");
        });
    } catch (error) {
      console.error("Unexpected error:", error);
      toast.error("Failed to delete loan.");
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <>
      <div className="bg-white p-4 md:p-10 rounded-xl">
        <h1 className="text-black text-xl font-semibold text-left">
          Pending Loan Application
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

        <div>
          <div className="overflow-x-auto mt-10 border rounded-xl border-[#64748B]">
            <table className="min-w-full table-auto">
              <thead>
                <tr className="bg-gray-100 shadow-md border-b border-gray-200 w-full text-[#64748B] text-base md:text-lg">
                  <th className="md:px-4 md:py-6 p-2 text-left">Type</th>
                  <th className="md:px-4 md:py-6 p-2 text-left">Sent Date</th>
                  <th className="md:px-4 md:py-6 p-2 text-left">Name</th>
                  <th className="md:px-4 md:py-6 p-2 text-left">Amount</th>
                  <th className="md:px-4 md:py-6 p-2 text-left">Status</th>
                  <th className="md:px-4 md:py-6 p-2 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {Array.isArray(pendingLoanData.loans) &&
                pendingLoanData.loans.length > 0 ? (
                  pendingLoanData.loans.map((item) => (
                    <tr key={item?.id} className="border-b ">
                      <td className="md:px-4 md:py-6 p-2">
                        {item?.applicationType}
                      </td>
                      <td className="md:px-4 md:py-6 p-2 text-nowrap">
                        {item?.createdAt
                          ? new Date(item.createdAt).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              }
                            )
                          : "N/A"}
                      </td>
                      <td className="md:px-4 md:py-6 p-2 text-nowrap">
                        {item?.personalInfo?.fullName}
                      </td>
                      <td className="md:px-4 md:py-6 p-2">${item?.amount}</td>
                      <td className="md:px-4 md:py-6 p-2">
                        <span
                          className={`px-4 py-1 font-semibold rounded-r-full rounded-l-full ${
                            item.status === "Approved"
                              ? "bg-[#DBEFE2] text-[#26AF4A]"
                              : item.status === "Pending"
                                ? "bg-[#E5EBFD] text-[#162176]"
                                : "bg-gray-200 text-gray-700"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="md:px-4 md:py-6 p-2 flex gap-2 min-w-[180px]">
                        {/* <button onClick={() => handleEdit(item.id)}>
                        <Image
                          src="/edit.svg"
                          alt="edit"
                          width={20}
                          height={20}
                        />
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
                      No approved loans found.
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
      </div>
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Pending Applications Info"
      >
        {selectedLoan && <ViewModal selectedLoan={selectedLoan} />}
      </Modal>
      {isRejectModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-4 rounded-md shadow-lg w-[500px] h-[350px] relative">
            {/* Close Button */}
            <button
              onClick={() => setIsRejectModalOpen(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-red-500"
            >
              <CircleX/>
            </button>

            <h2 className="text-2xl text-center font-semibold mb-1">
              Rejection Reason
            </h2>
            <p className="text-center text-gray-500 text-sm mb-5">
              Type below the reason for rejection
            </p>

            <textarea
              className="w-full py-2 px-3 border rounded-md"
              placeholder="Type here"
              rows={5}
              // value={rejectReason}
              // onChange={(e) => setRejectReason(e.target.value)}
            />

            <div className="flex justify-center mt-4">
              <button
                // onClick={handleRejectSubmit}
                className="bg-red-500 text-white text-lg font-semibold w-36 px-4 py-3 rounded hover:bg-white hover:text-red-700 hover:border hover:border-red-700"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Page;
