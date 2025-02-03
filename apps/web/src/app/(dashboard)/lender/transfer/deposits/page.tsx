import React from "react";
import Image from "next/image";
import TransactionCard from "../withdrawals/components/TransactionCard";

const page = () => {
  const transactionData = [
    {
      title: "Deposit From My Card",
      date: "12 January, 2025",
      amount: +1000,
      image: "/card.png",
    },

    {
      title: "Online Deposit",
      image: "/online.png",
      date: "2 January, 2025",
      amount: +800,
    },
    {
      title: "Deposit From My Card",
      date: "12 December, 2024",
      amount: +1800,
      image: "/card.png",
    },
  ];

  const deposits = [
    {
      description: "Deposit from Bank",
      transactionId: "TXN2233445566",
      amount: 800,
      date: "Jan 28, 2025",
    },
    {
      description: "Deposit from PayPal",
      transactionId: "TXN6677889900",
      amount: 400,
      date: "Jan 22, 2025",
    },
    {
      description: "Deposit from Credit Card",
      transactionId: "TXN1122446688",
      amount: 250,
      date: "Jan 19, 2025",
    },
    {
      description: "Deposit from Bank",
      transactionId: "TXN9988774455",
      amount: 1200,
      date: "Jan 16, 2025",
    },
    {
      description: "Deposit from PayPal",
      transactionId: "TXN5544332211",
      amount: 500,
      date: "Jan 12, 2025",
    },
  ];

  return (
    <div>
      <div className="flex flex-col md:flex-row items-center justify-between w-full gap-6 ">
        <div className="w-full md:w-[56%] rounded-xl border p-4 bg-white">
          <div className="flex items-center justify-between w-full">
            <p className="text-xl font-semibold">My Cards</p>
            <button className="text-[#343C6A] font-semibold ">SEE ALL</button>
          </div>
          <div className=" py-10 flex gap-5 flex-col md:flex-row items-center justify-between">
            
            <div className="relative w-[290px]">
              <p className="absolute top-12 left-7 text-white">$5,250.00</p>
              <Image
                src="/card1.png"
                alt="card"
                width={290}
                height={100}
                className="rounded-xl"
              />
              <p className="absolute bottom-4 left-8 text-sm text-gray-200 mt-2 text-center">
                5282 3456 7890 1289
              </p>
              <p className="absolute bottom-4 right-8 text-sm text-gray-200 mt-2 text-center">
                12/26
              </p>
            </div>
            <div className="relative w-[290px]">
              <p className="absolute top-12 left-7 text-white">$5,250.00</p>
              <Image
                src="/card2.png"
                alt="card"
                width={290}
                height={100}
                className="rounded-xl"
              />
              <p className="absolute bottom-4 left-8 text-sm text-gray-200 mt-2 text-center">
                5282 3456 7890 1289
              </p>
              <p className="absolute bottom-4 right-8 text-sm text-gray-200 mt-2 text-center">
                12/26
              </p>
            </div>
          </div>
        </div>
        <div className="w-full md:w-[44%] ">
          <div className="w-full border rounded-xl p-6 bg-white">
            <div className="flex items-center justify-between w-full">
              <p className="text-xl font-semibold">Recent Deposit</p>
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
                  type={"Deposits"}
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
          <p className="text-xl font-semibold">Deposits History</p>
          <button className="text-[#343C6A] font-semibold">SEE ALL</button>
        </div>

        <div className="mt-4 overflow-x-auto">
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
              {deposits.map((deposit, index) => (
                <tr key={index} className="border-b">
                  <td className="px-4 py-4">{deposit.description}</td>
                  <td className="px-4 py-4 text-[#FF1C74]">
                    {deposit.transactionId}
                  </td>
                  <td className="px-4 py-4 text-[#3465B2]">
                    ${deposit.amount}
                  </td>
                  <td className="px-4 py-4 text-[#07842A]">{deposit.date}</td>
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
