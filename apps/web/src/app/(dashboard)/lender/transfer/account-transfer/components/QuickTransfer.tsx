"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const users = [
  { id: 1, name: "Livia Bator", role: "Sister", img: "/accountImg1.png" },
  { id: 2, name: "Randy Press", role: "Doctor", img: "/accountImg2.png" },
  { id: 3, name: "Workman", role: "Designer", img: "/accountImg2.png" },
  { id: 4, name: "Anna Blake", role: "Engineer", img: "/accountImg1.png" },
];

export default function QuickTransfer() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [amount, setAmount] = useState("");

  const nextUser = () => setCurrentIndex((prev) => (prev + 1) % users.length);
  const prevUser = () =>
    setCurrentIndex((prev) => (prev - 1 + users.length) % users.length);

  return (
    <div className="bg-white shadow-md rounded-2xl border p-6 h-[330px] w-[475px] mx-auto">
      <h2 className="text-lg font-semibold text-text-darkblue">
        Quick Transfer
      </h2>
      <div className="bg-gray-100 p-4 rounded-2xl mt-4">
        <div className="relative  rounded-xl flex items-center overflow-hidden">
          <button
            onClick={prevUser}
            className="absolute left-2 p-2 bg-white rounded-full shadow"
          >
            <ChevronLeft className="text-gray-600" />
          </button>

          <div className="flex flex-col items-center w-full">
            <img
              src={users[currentIndex].img}
              alt={users[currentIndex].name}
              className="w-16 h-16 rounded-full border-2 border-white shadow-md"
            />
            <p className="text-sm font-medium mt-2">
              {users[currentIndex].name}
            </p>
            <p className="text-xs text-gray-500">{users[currentIndex].role}</p>
          </div>

          <button
            onClick={nextUser}
            className="absolute right-2 p-2 bg-white rounded-full shadow"
          >
            <ChevronRight className="text-gray-600" />
          </button>
        </div>
        <div className=" mt-8 flex items-center justify-between">
          <p className="text-sm text-text-darkblue font-light">Write Amount</p>

          <div className="flex items-center">
            <input
              type="text"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-[150px]  px-4 py-3 border-none bg-[#EDF1F7] rounded-l-full focus:outline-none focus:ring-0"
              placeholder="Enter amount"
              min={0}
            />
            <button className="px-6 -ml-2 flex items-center justify-center bg-bg-secondary text-white py-3 rounded-l-full rounded-r-full hover:bg-blue-700">
              Send{" "}
              <Image
                src="/paperPlane.png"
                alt=""
                width={20}
                height={20}
                className="ml-2"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
