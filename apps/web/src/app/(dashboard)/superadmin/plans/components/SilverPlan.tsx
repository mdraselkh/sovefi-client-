"use client";
import { InvestmentJoinedData } from "@/types/planType";
import Image from "next/image";
import React, { useState } from "react";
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
import ViewPlanModal from "./ViewPlanModel";
import axiosInstance from "@/lib/axiosInstance";
import { toast } from "sonner";

interface SilverPlanProps {
  approvedData: InvestmentJoinedData[];
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  setApprovedData: React.Dispatch<React.SetStateAction<InvestmentJoinedData[]>>;
  totalPages: number;
}

const SilverPlan: React.FC<SilverPlanProps> = ({
  approvedData,
  setApprovedData,
  currentPage,
  setCurrentPage,
  totalPages,
}) => {
  const data = approvedData.filter((d) => d.planName === "Silver Plan");
  console.log(data);
  console.log(approvedData);
  const [filterData, setFilterData] = useState<InvestmentJoinedData[]>(data);

  const [selectedPlan, setSelectedPlan] = useState<InvestmentJoinedData | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  // const handleEdit = (id: number) => {
  //   console.log(`Edit action triggered for ${id}`);
  // };

  const handleView = (id: number) => {
    const planData = filterData.find((item) => item.id === id);
    if (planData) {
      setSelectedPlan(planData);
      setIsModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPlan(null);
  };

  const handleDelete = (id: number) => {
    axiosInstance
      .delete(`/admin/user/${id}`)
      .then((response) => {
        console.log("Delete successful:", response.data);
        toast.success("Plan Data deleted successfully!");

        const updatedData = filterData.filter((user) => user.id !== id);
        setApprovedData((prevData) =>
          prevData.filter((user) => user.id !== id)
        );

        setFilterData(updatedData);
      })
      .catch((error) => {
        console.error("Delete failed:", error);
        toast.error("Failed to delete user.");
      });
  };
  return (
    <>
      <div>
        <div className="overflow-x-auto mt-10 border rounded-xl border-[#64748B]">
          <table className="min-w-full table-auto">
            <thead>
              <tr className="bg-gray-100 shadow-md border-b border-gray-200 text-[#64748B] text-lg">
                <th className="px-8 py-6 text-left">Username</th>
                <th className="px-8 py-6 text-left">Phone</th>
                <th className="px-8 py-6 text-left">Plan Name</th>
                <th className="px-8 py-6 text-left">Date Joined</th>
                <th className="px-8 py-6 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {filterData.length > 0 ? (
                filterData.map((item) => (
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
                    <td className="px-8 py-6 text-[#64748B]">{item.phone}</td>

                    <td className="px-8 py-6">
                      <span
                        className={`px-4 py-1 font-semibold rounded-r-full rounded-l-full capitalize ${
                          item.planName === "Basic Plan"
                            ? "bg-[#DBEFE2] text-[#26AF4A]"
                            : item.planName === "Silver Plan"
                              ? "bg-[#E5EBFD] text-[#162176]"
                              : item.planName === "Gold Plan"
                                ? "bg-[#faf4d5] text-[#f1d532]"
                                : item.planName === "Diamond Plan"
                                  ? "bg-[#e4f3f8] text-[#2b85b1]"
                                  : item.planName === "Platinum Plan"
                                    ? "bg-[#e1e1e1] text-[#b8b8b8]"
                                    : "bg-gray-200 text-gray-700"
                        }`}
                      >
                        {item.planName}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-[#64748B]">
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
                    <td className="px-8 py-6 flex gap-3">
                      {/* <button onClick={() => handleEdit(item.id)}>
                      <Image
                        src="/edit.svg"
                        alt="edit"
                        width={20}
                        height={20}
                      />
                    </button> */}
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
                    No silver plan data found.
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
      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title="Plans Info">
        {selectedPlan && <ViewPlanModal selectedPlan={selectedPlan} />}
      </Modal>
    </>
  );
};

export default SilverPlan;
