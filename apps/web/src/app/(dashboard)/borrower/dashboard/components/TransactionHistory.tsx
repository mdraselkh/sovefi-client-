"use client";
import React, { useState } from "react";

const TransactionHistory = () => {
  const [activeTab, setActiveTab] = useState<"today" | "weekly" | "monthly">(
    "today"
  );

  const transactions: Record<
    "today" | "weekly" | "monthly",
    {
      name: string;
      date: string;
      amount: string;
      card: string;
      status: string;
    }[]
  > = {
    today: [
      {
        name: "John Doe",
        date: "2025-01-30 14:30",
        amount: "$200",
        card: "**** 1234",
        status: "Succesfull",
      },
      {
        name: "Alice Smith",
        date: "2025-01-30 10:15",
        amount: "$150",
        card: "**** 5678",
        status: "Pending",
      },
    ],
    weekly: [
      {
        name: "Bob Johnson",
        date: "2025-01-28 16:45",
        amount: "$500",
        card: "**** 9101",
        status: "Failed",
      },
      {
        name: "Emma Brown",
        date: "2025-01-26 09:30",
        amount: "$300",
        card: "**** 1121",
        status: "Succesfull",
      },
    ],
    monthly: [
      {
        name: "Michael Scott",
        date: "2025-01-10 12:00",
        amount: "$1200",
        card: "**** 3141",
        status: "Succesfull",
      },
      {
        name: "Pam Beesly",
        date: "2025-01-05 08:20",
        amount: "$700",
        card: "**** 5161",
        status: "Pending",
      },
    ],
  };

  return (
    <div className="w-full bg-white rounded-md p-2">
      <div className="flex items-center justify-between w-full">
        <p className="text-xl">Transaction History</p>
        <div className="flex items-center justify-between bg-[#EFF6FF] rounded-r-full rounded-l-full px-4 py-2">
          <button
            onClick={() => setActiveTab("monthly")}
            className={`text-sm py-1 px-2 rounded-r-full rounded-l-full ${activeTab === "monthly" ? "bg-blue-500 text-white" : " text-gray-600"}`}
          >
            Monthly
          </button>
          <button
            onClick={() => setActiveTab("weekly")}
            className={`text-sm py-1 px-2 rounded-r-full rounded-l-full ${activeTab === "weekly" ? "bg-blue-500 text-white" : " text-gray-600"}`}
          >
            Weekly
          </button>
          <button
            onClick={() => setActiveTab("today")}
            className={`text-sm py-1 px-2 rounded-r-full rounded-l-full ${activeTab === "today" ? "bg-blue-500 text-white" : " text-gray-600"}`}
          >
            Today
          </button>
        </div>
      </div>
      <div className="mt-4">
        <table className="w-full">
          <thead>
            <tr className="border-t border-b text-text-graylight text-sm">
              <th className=" px-4 py-3">Name</th>
              <th className=" px-4 py-3">Date/Time</th>
              <th className=" px-4 py-3">Amount/Card No.</th>
              <th className=" px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions[activeTab].map((transaction, index) => (
              <tr key={index} className="">
                <td className="  px-4 py-2">{transaction.name}</td>
                <td className="  px-4 py-2">{transaction.date}</td>
                <td className="  px-4 py-2 flex items-center justify-center">
                  <span className="flex flex-col items-end gap-1">
                    <span >${transaction.amount}</span>
                    <span className="text-sm text-text-graylight">{transaction.card}</span>
                  </span>
                </td>
               
                <td className=" px-4 py-2">
                <span
                        className={`px-4 py-1 font-semibold rounded-r-full rounded-l-full ${
                          transaction.status === "Succesfull"
                            ? "bg-[#DBEFE2] text-[#47eb73]"
                            : transaction.status === "Pending"
                              ? "bg-[#FEF3C7] text-[#D97706]"
                              : transaction.status === "Failed"
                                ? "bg-[#FEE2E2] text-[#e96767]"
                                : "bg-gray-200 text-gray-700"
                        }`}
                      >
                        {transaction.status}
                      </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionHistory;
