import React from "react";
import WithdrawGraph from "./components/WeeklyActivityChart";
import TransactionCard from "./components/TransactionCard";
import Image from "next/image";

const page = () => {
  const transactionData = [
    {
      title: "Withdrawal From My Card",
      date: "12 January, 2025",
      amount: -1000,
      image: "/card.png",
    },

    {
      title: "Online Withdrawal",
      image: "/online.png",
      date: "2 January, 2025",
      amount: -800,
    },
    {
      title: "Withdrawal From My Card",
      date: "12 December, 2024",
      amount: -1800,
      image: "/card.png",
    },
  ];

  const withdrawals = [
    {
      description: "Withdrawal to Bank",
      transactionId: "TXN123456789",
      amount: 500,
      date: "Jan 25, 2025",
    },
    {
      description: "Withdrawal to PayPal",
      transactionId: "TXN987654321",
      amount: 200,
      date: "Jan 20, 2025",
    },
    {
      description: "Withdrawal to Credit Card",
      transactionId: "TXN1122334455",
      amount: 150,
      date: "Jan 18, 2025",
    },
    {
      description: "Withdrawal to Bank",
      transactionId: "TXN5566778899",
      amount: 1000,
      date: "Jan 15, 2025",
    },
    {
      description: "Withdrawal to PayPal",
      transactionId: "TXN9988776655",
      amount: 300,
      date: "Jan 10, 2025",
    },
  ];

  return (
    <div>
      <div className="flex flex-col md:flex-row items-center justify-between w-full gap-6 ">
        <div className="w-full md:w-[56%]">
          <WithdrawGraph />
        </div>
        <div className="w-full md:w-[44%]">
          <div className="w-full border rounded-xl p-6 bg-white">
            <div className="flex items-center justify-between w-full">
              <p className="text-xl font-semibold">Recent Withdrawals</p>
              <button className="text-[#343C6A] font-semibold ">SEE ALL</button>
            </div>
            {transactionData.map((item, index) => (
              <div
                key={index}
                className="w-full mt-5 flex flex-col items-start gap-3"
              >
                <TransactionCard
                  title={item.title}
                  image={item.image}
                  type={"Withdrawals"}
                  date={item.date}
                  amount={item.amount}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-5 w-full rounded-xl border p-2 bg-white">
        <div className="w-full flex items-center justify-between px-2 py-3">
          <p className="text-xl font-semibold">Withdrawals History</p>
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
              {withdrawals.map((withdrawal, index) => (
                <tr key={index} className="border-b">
                  <td className="px-4 py-4">{withdrawal.description}</td>
                  <td className="px-4 py-4 text-[#FF1C74]">
                    {withdrawal.transactionId}
                  </td>
                  <td className="px-4 py-4 text-[#3465B2]">
                    ${withdrawal.amount}
                  </td>
                  <td className="px-4 py-4 text-[#07842A]">
                    {withdrawal.date}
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
  );
};

export default page;
