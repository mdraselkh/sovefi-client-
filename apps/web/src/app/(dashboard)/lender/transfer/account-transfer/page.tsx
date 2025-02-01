import React from "react";
import BalanceHistoryChart from "./components/BalanceHistoryChart";
import ExpenseStatistics from "./components/ExpenseStatistics";
import Image from "next/image";
import QuickTransfer from "./components/QuickTransfer";

const balanceHistory = [
  {
    description: "Deposit from Bank",
    transactionId: "TXN2233445566",
    amount: 800,
    type: "deposit",
    date: "Jan 28, 2025",
  },
  {
    description: "Withdrawal for Shopping",
    transactionId: "TXN1122334455",
    amount: -300,
    type: "withdrawal",
    date: "Jan 25, 2025",
  },
  {
    description: "Deposit from PayPal",
    transactionId: "TXN6677889900",
    amount: 400,
    type: "deposit",
    date: "Jan 22, 2025",
  },
  {
    description: "Withdrawal for Rent",
    transactionId: "TXN9988776655",
    amount: -1200,
    type: "withdrawal",
    date: "Jan 20, 2025",
  },
  {
    description: "Deposit from Credit Card",
    transactionId: "TXN1122446688",
    amount: 250,
    type: "deposit",
    date: "Jan 19, 2025",
  },]

const page = () => {
  return (
    <div className="flex flex-col items-start gap-5">
      <div className="flex items-start gap-5">

      <BalanceHistoryChart />
      <ExpenseStatistics/>
      <QuickTransfer/>
      </div>
       <div className="mt-5 w-full rounded-xl border p-2 bg-white">
              <div className="w-full flex items-center justify-between px-2 py-3">
                <p className="text-xl font-semibold">Balance Transfer History</p>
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
                    {balanceHistory.map((balance, index) => (
                      <tr key={index} className="border-b">
                        <td className="px-4 py-4">{balance.description}</td>
                        <td className="px-4 py-4 text-[#FF1C74]">
                          {balance.transactionId}
                        </td>
                        <td className="px-4 py-4 text-[#3465B2]">
                          ${balance.amount}
                        </td>
                        <td className="px-4 py-4 text-[#07842A]">{balance.date}</td>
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
  );
};

export default page;
