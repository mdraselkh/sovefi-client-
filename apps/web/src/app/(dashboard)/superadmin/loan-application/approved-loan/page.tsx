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
  PaginationEllipsis,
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
import ViewModal from "./components/ViewModal";
import LoadingSpinner from "@/app/(dashboard)/components/LoadingSpinner";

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

  console.log(isAuthenticated, user);
  const [approvedLoanData, setApprovedLoanData] = useState<{
    loans: Loan[];
    totalPages: number;
  }>({
    loans: [],
    totalPages: 1,
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10;
  const status = "Approved";
  const [selectedLoan, setSelectedLoan] = useState<LoanDetails | null>(null);
  const [allLoanData, setAllLoanData] = useState<LoanDetails[]>([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);
  

  useEffect(() => {
    fetchPendingLoan(currentPage);
  }, [currentPage]);

  const fetchPendingLoan = async (page: number) => {
    try {
      setLoading(true);
      axiosInstance
        .get(`/admin/loan?page=${page}&limit=${limit}&status=${status}`)
        .then((response: AxiosResponse) => {
          console.log("Response:", response.data);
          const data = response.data.data;
          if (data?.loans && Array.isArray(data.loans)) {
            setTotalPages(data.totalPages || 1);
            setAllLoanData(data.loans);
            setApprovedLoanData({
              loans: data.loans,
              totalPages: data.totalPages || 1,
            });
            toast.success("Approved loans fetched successfully!");
          } else {
            setApprovedLoanData({ loans: [], totalPages: 1 });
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
    }finally{
      setLoading(false);
    }
  };

  console.log(allLoanData);

  const handleStatusChange = async (id: number, newStatus: string) => {
    try {
      axiosInstance
        .put(`/admin/loanstatus/${id}`, { status: newStatus })
        .then(() => {
          setApprovedLoanData((prevData) => {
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
          setApprovedLoanData((prevData) => {
            const updatedLoans = prevData.loans.filter(
              (loan) => loan.id !== id
            );
            toast.success("Approved Loan deleted successfully!");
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

  if(loading){
    return <LoadingSpinner/>;
  }

  return (
    <>
      <div className="bg-white py-10 px-10 rounded-xl">
        <h1 className="text-black text-xl font-semibold text-left">
          Approved Loan Application
        </h1>
        <div className="flex items-end w-full justify-end">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-start gap-3 px-2 py-2 border rounded-md">
              <Image src="/search.png" alt="icon" width={20} height={20} />
              <input
                id="search"
                name="search"
                type="text"
                placeholder="Search"
                className="bg-transparent focus:outline-none"
              />
            </div>
            <div className="flex gap-3 px-2 py-2 border rounded-md">
              <Image src="/filter.svg" alt="icon" width={20} height={20} />
              <button className="text-[#64748B]">Filters</button>
            </div>
          </div>
        </div>

        <div>
          <div className="overflow-x-auto mt-10 border rounded-xl border-[#64748B]">
            <table className="min-w-full table-auto">
              <thead>
                <tr className="bg-gray-100 shadow-md border-b border-gray-200 w-full text-[#64748B] text-lg">
                  <th className="px-8 py-6 text-left">Type</th>
                  <th className="px-8 py-6 text-left">Sent Date</th>
                  <th className="px-8 py-6 text-left">Name</th>
                  <th className="px-8 py-6 text-left">Amount</th>
                  <th className="px-8 py-6 text-left">Status</th>
                  <th className="px-8 py-6 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {Array.isArray(approvedLoanData.loans) &&
                approvedLoanData.loans.length > 0 ? (
                  approvedLoanData.loans.map((item) => (
                    <tr key={item?.id} className="border-b">
                      <td className="px-8 py-6">{item?.applicationType}</td>
                      <td className="px-8 py-6">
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
                      <td className="px-8 py-6">
                        {item?.personalInfo?.fullName}
                      </td>
                      <td className="px-8 py-6">${item?.amount}</td>
                      <td className="px-8 py-6">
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
                      <td className="px-8 py-6 flex gap-2">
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
              <PaginationItem>
                <PaginationItem>
                  <PaginationPrevious
                    href="#"
                    className={`${
                      currentPage === 1 ? "pointer-events-none opacity-50" : ""
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      if (currentPage > 1) {
                        setCurrentPage((prev) => prev - 1);
                      }
                    }}
                  />
                </PaginationItem>
              </PaginationItem>

              {[...Array(totalPages)].map((_, index) => (
                <PaginationItem key={index}>
                  <PaginationLink
                    href="#"
                    isActive={currentPage === index + 1}
                    onClick={() => setCurrentPage(index + 1)}
                  >
                    {index + 1}
                  </PaginationLink>
                </PaginationItem>
              ))}

              {totalPages > 5 && <PaginationEllipsis />}

              <PaginationItem>
                <PaginationNext
                  href="#"
                  className={`${
                    currentPage === totalPages
                      ? "pointer-events-none opacity-50"
                      : ""
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    if (currentPage < totalPages) {
                      setCurrentPage((prev) => prev + 1);
                    }
                  }}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Approved Applications Info"
      >
        {selectedLoan && <ViewModal selectedLoan={selectedLoan} />}
      </Modal>
    </>
  );
};

export default Page;
