"use client";
import Image from "next/image";
import React from "react";

const Borrower = () => {
  // Mock data for demonstration
  const data = [
    {
        id: 1,
        username: "JohnDoe",
        email: "johndoe@example.com",
        type: "Lender",
        lastActive: "Jan 4, 2025",
        dateAdded: "Dec 15, 2024",
      },
      {
        id: 2,
        username: "JaneSmith",
        email: "janesmith@example.com",
        type: "Borrower",
        lastActive: "Jan 3, 2025",
        dateAdded: "Nov 20, 2024",
      },
      {
        id: 3,
        username: "AliceBrown",
        email: "alicebrown@example.com",
        type: "Lender",
        lastActive: "Jan 2, 2025",
        dateAdded: "Jan 1, 2025",
      },
      {
        id: 4,
        username: "BobJones",
        email: "bobjones@example.com",
        type: "Borrower",
        lastActive: "Jan 1, 2025",
        dateAdded: "Dec 10, 2024",
      },
      {
        id: 5,
        username: "ClaraBell",
        email: "clarabell@example.com",
        type: "Lender",
        lastActive: "Dec 30, 2024",
        dateAdded: "Dec 1, 2024",
      },
      {
        id: 6,
        username: "DavidLee",
        email: "davidlee@example.com",
        type: "Borrower",
        lastActive: "Dec 25, 2024",
        dateAdded: "Nov 25, 2024",
      },
      {
        id: 7,
        username: "EvaGreen",
        email: "evagreen@example.com",
        type: "Lender",
        lastActive: "Dec 20, 2024",
        dateAdded: "Nov 15, 2024",
      },
      {
        id: 8,
        username: "FrankWhite",
        email: "frankwhite@example.com",
        type: "Borrower",
        lastActive: "Dec 15, 2024",
        dateAdded: "Nov 10, 2024",
      },
      {
        id: 9,
        username: "GraceHall",
        email: "gracehall@example.com",
        type: "Lender",
        lastActive: "Dec 10, 2024",
        dateAdded: "Nov 5, 2024",
      },
      {
        id: 10,
        username: "HenryClark",
        email: "henryclark@example.com",
        type: "Borrower",
        lastActive: "Dec 5, 2024",
        dateAdded: "Nov 1, 2024",
      },
  ];

  const filterData=data.filter((d)=> d.type==="Borrower");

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
    <div className="overflow-x-auto mt-10 border rounded-xl border-[#64748B]">
      <table className="min-w-full table-auto">
        <thead>
          <tr className="bg-gray-100 shadow-md border-b border-gray-200 text-[#64748B] text-lg">
            <th className="px-8 py-6 text-left">Username</th>
            <th className="px-8 py-6 text-left">Type</th>
            <th className="px-8 py-6 text-left">Last Active</th>
            <th className="px-8 py-6 text-left">Date Added</th>
            <th className="px-8 py-6 text-left">Action</th>
          </tr>
        </thead>
        <tbody>
          {filterData.map((item) => (
            <tr key={item.id} className="border-b">
              <td className="px-8 py-6 flex items-center gap-3">
                <Image src='/user-icon.png' alt="profile" width={40} height={40} className="w-14 h-14" />
              <div className="flex flex-col items-start gap-1">
                    <p className="font-semibold text-[#020817]">{item.username}</p>
                    <p className="text-[#64748B]">{item.email}</p>
                  </div>
              </td>
              <td className="px-8 py-6">
                <span
                  className={`px-4 py-1 font-semibold rounded-r-full rounded-l-full ${
                    item.type === "Lender"
                      ? "bg-[#DBEFE2] text-[#26AF4A]"
                      : item.type === "Borrower"
                        ? "bg-[#E5EBFD] text-[#162176]"
                        : "bg-gray-200 text-gray-700"
                  }`}
                >
                  {item.type}
                </span>
              </td>
              <td className="px-8 py-6 text-[#64748B]">{item.lastActive}</td>
              <td className="px-8 py-6 text-[#64748B]">{item.dateAdded}</td>
              <td className="px-8 py-6 flex gap-3">
                <button onClick={() => handleEdit(item.id)}>
                  <Image src="/edit.svg" alt="edit" width={20} height={20} />
                </button>
                <button onClick={() => handleView(item.id)}>
                  <Image src="/view.svg" alt="edit" width={20} height={20} />
                </button>
                <button onClick={() => handleDelete(item.id)}>
                  <Image src="/delete.svg" alt="edit" width={20} height={20} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Borrower;
