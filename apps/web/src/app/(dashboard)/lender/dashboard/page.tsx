
import React from "react";
import CalculateAmount from "./components/CalculateAmount";
import MoneyTransfer from "./components/MoneyTransfer";
import Image from "next/image";
import ChangePlan from "./components/ChangePlan";
import YearlyInvestmentChart from "./components/YearlyInvestmentChart";
import MonthlyRevenueChart from "./components/MonthlyRevenueChart";

const page = () => {
  const investmentHistory = [
    {
      description: "Investment in Stocks",
      transactionId: "INV1234567890",
      amount: 1500,
      date: "Jan 30, 2025",
    },
    {
      description: "Investment in Mutual Funds",
      transactionId: "INV0987654321",
      amount: 2000,
      date: "Jan 25, 2025",
    },
    {
      description: "Investment in Cryptocurrency",
      transactionId: "INV1122334455",
      amount: 500,
      date: "Jan 20, 2025",
    },
    {
      description: "Investment in Real Estate",
      transactionId: "INV6677889900",
      amount: 3000,
      date: "Jan 15, 2025",
    },
    {
      description: "Investment in Gold",
      transactionId: "INV5544332211",
      amount: 1200,
      date: "Jan 10, 2025",
    },
  ];

  return (
    <div className="flex flex-col-reverse lg:flex-row items-start justify-between gap-5">
      <div className="lg:w-[60%] flex flex-col items-start gap-5">
        <div className="flex  flex-col w-full 2xl:flex-row items-start 2xl:items-center justify-between gap-4">
          <CalculateAmount />
          <MoneyTransfer />
        </div>
        <div className="mt-5 w-full rounded-xl border p-2 bg-white">
          <div className="w-full flex items-center justify-between px-2 py-3">
            <p className="text-xl font-semibold">Investments History</p>
            <button className="text-[#343C6A] font-semibold">SEE ALL</button>
          </div>

          <div className="mt-4 w-full overflow-x-auto">
            <table className="min-w-full table-auto">
              <thead className="bg-gray-100">
                <tr>
                  <th className="py-3 px-4 text-left text-sm font-medium text-gray-600">
                    Description
                  </th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-gray-600">
                    Transaction ID
                  </th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-gray-600">
                    Amount
                  </th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-gray-600">
                    Date
                  </th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-gray-600">
                    Receipt
                  </th>
                </tr>
              </thead>
              <tbody>
                {investmentHistory.map((Investment, index) => (
                  <tr key={index} className="border-b">
                    <td className="px-4 py-4">{Investment.description}</td>
                    <td className="px-4 py-4 text-[#FF1C74]">
                      {Investment.transactionId}
                    </td>
                    <td className="px-4 py-4 text-[#3465B2]">
                      ${Investment.amount}
                    </td>
                    <td className="px-4 py-4 text-[#07842A]">
                      {Investment.date}
                    </td>
                    <td className="px-4 py-4">
                      <Image
                        src="/receipt.png"
                        alt="receipt"
                        width={50}
                        height={50}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="lg:w-[40%] flex flex-col gap-4 items-start">
        <div className="p-4 w-full">
          <h3 className="text-2xl font-semibold ">Yealry Total Investment</h3>

        <YearlyInvestmentChart />
        </div>
        <div className="p-4 w-full">
          <h3 className="text-2xl font-semibold ">Monthly Revenue</h3>

          <MonthlyRevenueChart />

        </div>
        <ChangePlan />
      </div>
    </div>
  );
};

export default page;
