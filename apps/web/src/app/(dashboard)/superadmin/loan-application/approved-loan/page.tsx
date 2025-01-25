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

const Page = () => {
  const user = useSelector((state: RootState) => state.user.user);
  const isAuthenticated = useSelector(
    (state: RootState) => state.user.isAuthenticated
  );

  console.log(isAuthenticated, user);

  const [approvedLoanData, setApprovedLoanData] = useState<[]>([]);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10;
  const status = "Pending";

  useEffect(() => {
    fetchPendingLoan(currentPage);
  }, [currentPage]);

  const fetchPendingLoan = async (page: number) => {
    try {

      axiosInstance
        .get(`/admin/loan?page=${page}&limit=${limit}&status=${status}`)
        .then((response: AxiosResponse) => {
          console.log("Response:", response.data);
          setTotalPages(response.data.totalPages || 1);
          setApprovedLoanData(response.data.loans);
          console.log(approvedLoanData);
          console.log(response.data.loans);
          toast.success("Approved loans fetched successfully!");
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
    }
  };

  const handleStatusChange = async (id: number, newStatus: string) => {
    // try {
    //   await axiosInstance.put(`/loans/${id}/status`, { status: newStatus });
    //   setApprovedLoanData((prevData) =>
    //     prevData.map((loan) =>
    //       loan.id === id ? { ...loan, status: newStatus } : loan
    //     )
    //   );
    //   toast.success(`Status updated to ${newStatus}`);
    // } catch (error) {
    //   toast.error("Failed to update status.");
    // }
  };

  const handleView = (id: number) => {
    console.log(`View action triggered for ${id}`);
  };

  const handleDelete = (id: number) => {
    console.log(`Delete action triggered for ${id}`);
  };

  return (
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
              {approvedLoanData.length > 0 ? (
                approvedLoanData.map((item) => (
                  <tr key={item?.id} className="border-b">
                    <td className="px-8 py-6">{item?.type}</td>
                    <td className="px-8 py-6">{item?.sentDate}</td>
                    <td className="px-8 py-6">{item.name}</td>
                    <td className="px-8 py-6">${item.amount}</td>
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
                    <td className="px-8 py-6 flex gap-3">
                      {/* <button onClick={() => handleEdit(item.id)}>
                        <Image
                          src="/edit.svg"
                          alt="edit"
                          width={20}
                          height={20}
                        />
                      </button> */}
                      <select
                        value={item.status}
                        onChange={(e) =>
                          handleStatusChange(item.id, e.target.value)
                        }
                        className="px-4 py-1 font-semibold rounded-r-full rounded-l-full bg-gray-100 border"
                      >
                        <option value="Approved">Approved</option>
                        <option value="Pending">Pending</option>
                      </select>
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
              <PaginationPrevious
                href="#"
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              />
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
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
};

export default Page;
