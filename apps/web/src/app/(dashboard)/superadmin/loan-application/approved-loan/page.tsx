"use client";
import { RootState } from "@/redux/store";
import axiosInstance from "@/lib/axiosInstance";
import { AxiosError, AxiosResponse } from "axios";
import Image from "next/image";
import { useSelector } from "react-redux";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

const Page = () => {
  const data = [
    {
      id: 1,
      type: "Investment",
      sentDate: "2025-01-01",
      name: "John Doe",
      amount: 1000,
      status: "Pending",
    },
    {
      id: 2,
      type: "Savings",
      sentDate: "2025-01-10",
      name: "Alice Smith",
      amount: 500,
      status: "Approved",
    },
    {
      id: 3,
      type: "Loan",
      sentDate: "2025-01-15",
      name: "Charlie Brown",
      amount: 2000,
      status: "Approved",
    },
    {
      id: 4,
      type: "Payment",
      sentDate: "2025-01-20",
      name: "Eve Johnson",
      amount: 750,
      status: "Pending",
    },
    {
      id: 5,
      type: "Deposit",
      sentDate: "2025-01-25",
      name: "Grace Lee",
      amount: 1500,
      status: "Approved",
    },
    {
      id: 6,
      type: "Investment",
      sentDate: "2025-01-30",
      name: "Ivy Wilson",
      amount: 1800,
      status: "Pending",
    },
    {
      id: 7,
      type: "Savings",
      sentDate: "2025-02-01",
      name: "Kelly Davis",
      amount: 400,
      status: "Approved",
    },
    {
      id: 8,
      type: "Loan",
      sentDate: "2025-02-05",
      name: "Mason Clark",
      amount: 1200,
      status: "Approved",
    },
    {
      id: 9,
      type: "Payment",
      sentDate: "2025-02-10",
      name: "Oliver Hall",
      amount: 600,
      status: "Pending",
    },
    {
      id: 10,
      type: "Deposit",
      sentDate: "2025-02-15",
      name: "Quinn Harris",
      amount: 1400,
      status: "Pending",
    },
  ];




  const filterData = data.filter((d) => d.status === "Approved");
  const user = useSelector((state: RootState) => state.user.user);
  const isAuthenticated = useSelector(
    (state: RootState) => state.user.isAuthenticated
  );

  console.log(isAuthenticated,user);

  const [approvedLoanData, setApprovedLoanData] = useState<
    {
      id: number;
      type: string;
      sentDate: string;
      name: string;
      amount: number;
      status: string;
    }[]
  >([]);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10; 
  const status = "Approved";

  useEffect(() => {
    fetchPendingLoan(currentPage);
  }, [currentPage]);

  const fetchPendingLoan = async (page: number) => {
    try {
      
      axiosInstance
      .get(`/loans/admin?page=${page}&limit=${limit}&status=${status}`)
      .then((response: AxiosResponse) => {
        console.log("Response:", response.data);
        setTotalPages(response.data.totalPages || 1);
        // setPendingLoanData(response.data);
        // toast.success("Approved loans fetched successfully!");
       
      })
    
    } catch (error: AxiosError | any) {
      console.error("Error fetching approved loans:", error?.response?.data || error.message);
      toast.error(error.message || "Failed to fetch approved loans.");
    }
  };

  const handleEdit = (id: number) => {
    console.log(`Edit action triggered for ${id}`);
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
            {filterData.map((item) => (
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
                  <button onClick={() => handleEdit(item.id)}>
                    <Image src="/edit.svg" alt="edit" width={20} height={20} />
                  </button>
                  <button onClick={() => handleView(item.id)}>
                    <Image src="/view.svg" alt="edit" width={20} height={20} />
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
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Page;
