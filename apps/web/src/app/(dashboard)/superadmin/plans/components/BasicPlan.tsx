"use client";
import Image from "next/image";
import React from "react";

const BasicPlan = () => {
  const data = [
    {
      id: 1,
      username: "JohnDoe",
      phone: "123-456-7890",
      email: "johndoe@example.com",
      plan: "basic",
      dateJoined: "July 4, 2024",
    },
    {
      id: 2,
      username: "JaneSmith",
      phone: "234-567-8901",
      email: "janesmith@example.com",
      plan: "silver",
      dateJoined: "July 4, 2024",
    },
    {
      id: 3,
      username: "MikeBrown",
      phone: "345-678-9012",
      email: "mikebrown@example.com",
      plan: "gold",
      dateJoined: "July 4, 2024",
    },
    {
      id: 4,
      username: "SaraConnor",
      phone: "456-789-0123",
      email: "saraconnor@example.com",
      plan: "basic",
      dateJoined: "July 4, 2024",
    },
    {
      id: 5,
      username: "ChrisEvans",
      phone: "567-890-1234",
      email: "chrisevans@example.com",
      plan: "gold",
      dateJoined: "July 4, 2024",
    },
    {
      id: 6,
      username: "EmmaWatson",
      phone: "678-901-2345",
      email: "emmawatson@example.com",
      plan: "silver",
      dateJoined: "July 4, 2024",
    },
    {
      id: 7,
      username: "LiamPayne",
      phone: "789-012-3456",
      email: "liampayne@example.com",
      plan: "basic",
      dateJoined: "July 4, 2024",
    },
    {
      id: 8,
      username: "OliviaHolt",
      phone: "890-123-4567",
      email: "oliviaholt@example.com",
      plan: "gold",
      dateJoined: "July 4, 2024",
    },
    {
      id: 9,
      username: "EthanHunt",
      phone: "901-234-5678",
      email: "ethanhunt@example.com",
      plan: "silver",
      dateJoined: "July 4, 2024",
    },
    {
      id: 10,
      username: "SophiaLee",
      phone: "012-345-6789",
      email: "sophialee@example.com",
      plan: "basic",
      dateJoined: "July 4, 2024",
    },
  ];

  const filterData = data.filter((d) => d.plan === "basic");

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
            <th className="px-8 py-6 text-left">Phone</th>
            <th className="px-8 py-6 text-left">Plans</th>
            <th className="px-8 py-6 text-left">Date Joined</th>
            <th className="px-8 py-6 text-left">Action</th>
          </tr>
        </thead>
        <tbody>
          {filterData.map((item) => (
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
                    {item.username}
                  </p>
                  <p className="text-[#64748B]">{item.email}</p>
                </div>
              </td>
              <td className="px-8 py-6 text-[#64748B]">{item.phone}</td>

              <td className="px-8 py-6">
                <span
                  className={`px-4 py-1 font-semibold rounded-r-full rounded-l-full capitalize ${
                    item.plan === "basic"
                      ? "bg-[#DBEFE2] text-[#26AF4A]"
                      : item.plan === "silver"
                        ? "bg-[#E5EBFD] text-[#162176]"
                        : item.plan === "gold"
                          ? "bg-[#faf4d5] text-[#f1d532]"
                          : "bg-gray-200 text-gray-700"
                  }`}
                >
                  {item.plan}
                </span>
              </td>
              <td className="px-8 py-6 text-[#64748B]">{item.dateJoined}</td>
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

export default BasicPlan;
