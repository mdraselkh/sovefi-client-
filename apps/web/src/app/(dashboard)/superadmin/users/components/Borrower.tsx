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
import { toast } from "sonner";
import axios, { AxiosResponse } from "axios";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Modal } from "@/components/ui/Modal";
import ViewUserModal from "./ViewUserModel";
import LoadingSpinner from "@/app/(dashboard)/components/LoadingSpinner";

interface Users {
  id: number;
  createdAt: string;
  fullName: string;
  email: string;
  role: string;
  lastActive?: string;
  gender?: string;
  phone?: string;
  verifiedAt?: string;
}

const Borrower = ({
  searchData,
  filterData,
}: {
  searchData: string;
  filterData: string | null;
}) => {
  const [borrower, setBorrowerData] = useState<Users[]>([]);
  const [selectedUser, setSelectedUser] = useState<Users | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  // const [totalCount, setTotalCount] = useState(1);
  const limit = 10;

  useEffect(() => {
    fetchAllBorrower(currentPage);
  }, [currentPage, searchData, filterData]);

  const fetchAllBorrower = async (page: number) => {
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

      const queryString = new URLSearchParams(params).toString();

      axiosInstance
        .get(`/admin/user?${queryString}`)
        .then((response: AxiosResponse) => {
          console.log("Response:", response.data);
          const { currentPage, users } = response.data.data;

          const borrower = users.filter((u: Users) => u.role === "BORROWER");
          console.log(borrower);
          if (borrower) {
            // setTotalCount(totalCount);
            // const borrowerCount = borrower.length;
            // console.log(borrowerCount);
            // const totalPages = Math.ceil(borrowerCount / limit);
            setTotalPages(totalPages || 1);
            setCurrentPage(currentPage);
            setBorrowerData(borrower);
            toast.success("All Borrower fetched successfully!");
          } else {
            setBorrowerData([]);
            toast.error("No Borrower Found.");
          }
        });
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.error(
          "Error fetching user:",
          error.response?.data || error.message
        );
        toast.error(
          error.response?.data?.message ||
            error.message ||
            "Failed to fetch user list."
        );
      } else {
        console.error("Unexpected error:", error);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (id: number, newRole: string) => {
    try {
      axiosInstance.put(`/admin/userole/${id}`, { role: newRole }).then(() => {
        setBorrowerData((prevData) =>
          prevData.map((user) =>
            user.id === id ? { ...user, role: newRole } : user
          )
        );
        toast.success(`Role updated to ${newRole}`);
      });
    } catch (error) {
      console.error("Failed to update role.", error);
    }
  };

  const handleView = (id: number) => {
    console.log(id);
    const userData = borrower.find((u) => u.id === id);
    if (userData) {
      setSelectedUser(userData);
      setIsModalOpen(true);
    }
    console.log(selectedUser);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  const handleDelete = (id: number) => {
    axiosInstance
      .delete(`/admin/user/${id}`)
      .then((response) => {
        console.log("Delete successful:", response.data);
        toast.success("Borrower deleted successfully!");

        setBorrowerData((prevData) =>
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
      <div>
        <div className="overflow-x-auto mt-10 border rounded-xl border-[#64748B]">
          <table className="min-w-full table-auto">
            <thead>
              <tr className="bg-gray-100 shadow-md border-b border-gray-200 text-[#64748B] text-lg">
                <th className="px-8 py-6 text-left">Username</th>
                <th className="px-8 py-6 text-left">Role</th>
                <th className="px-8 py-6 text-left">Last Active</th>
                <th className="px-8 py-6 text-left">Date Joined</th>
                <th className="px-8 py-6 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {borrower.length > 0 ? (
                borrower.map((item) => (
                  <tr key={item.id} className="border-b">
                    <td className="px-8 py-6 flex items-center gap-3">
                      <Image
                        src="/user-icon.png"
                        alt="profile"
                        width={40}
                        height={40}
                        className="w-14 h-14"
                      />
                      <div className="flex flex-col items-start gap-1">
                        <p className="font-semibold text-[#020817]">
                          {item.fullName}
                        </p>
                        <p className="text-[#64748B]">{item.email}</p>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span
                        className={`px-4 py-1 font-semibold rounded-r-full rounded-l-full ${
                          item.role === "Lender"
                            ? "bg-[#DBEFE2] text-[#26AF4A]"
                            : item.role === "Borrower"
                              ? "bg-[#E5EBFD] text-[#162176]"
                              : "bg-gray-200 text-gray-700"
                        }`}
                      >
                        {item.role}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-[#64748B]">
                      {item.lastActive
                        ? new Date(item.lastActive).toLocaleString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: true,
                          })
                        : "N/A"}
                    </td>
                    <td className="px-8 py-6 text-[#64748B]">
                      {item?.verifiedAt
                        ? new Date(item.verifiedAt).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            }
                          )
                        : "N/A"}
                    </td>
                    <td className="px-4 py-6 flex gap-3 ">
                      <Select
                        value={item.role}
                        onValueChange={(value: string) =>
                          handleRoleChange(item.id, value)
                        }
                      >
                        <SelectTrigger className="w-32 text-sm font-semibold bg-transparent border-none shadow-none focus:outline-none focus:border-none focus:ring-0">
                          <SelectValue>{item.role}</SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="UNVERIFIED">Unverified</SelectItem>
                          <SelectItem value="LENDER">Lender</SelectItem>
                          <SelectItem value="BORROWER">Borrower</SelectItem>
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
                    No borrower found.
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
        title="Borrower Info"
      >
        {selectedUser && <ViewUserModal selectedUser={selectedUser} />}
      </Modal>
    </>
  );
};

export default Borrower;
