'use client'
import Image from "next/image";
import React from "react";

const page = () => {
  const data = [
    {
      id: 1,
      name: "John Doe",
      email: "john@gmail.com",
      address: "123 Main St",
      contact: "+1 (399) 732-3743",
      status: "Approved",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@gmail.com",
      address: "456 Oak St",
      contact: "+1 (399) 654-3210",
      status: "Approved",
    },
    {
      id: 3,
      name: "Alice Johnson",
      email: "alice@gmail.com",
      address: "789 Pine St",
      contact: "+1 (399) 777-8888",
      status: "Pending",
    },
    {
      id: 4,
      name: "Bob Brown",
      email: "bob@gmail.com",
      address: "987 Cedar St",
      contact: "+1 (399) 333-4444",
      status: "Rejected",
    },
    {
      id: 5,
      name: "Charlie White",
      email: "charlie@gmail.com",
      address: "123 Birch St",
      contact: "+1 (399) 111-2222",
      status: "Approved",
    },
    {
      id: 6,
      name: "Emma Green",
      email: "emma@gmail.com",
      address: "654 Maple St",
      contact: "+1 (399) 555-6666",
      status: "Pending",
    },
    {
      id: 7,
      name: "Daniel Blue",
      email: "daniel@gmail.com",
      address: "321 Elm St",
      contact: "+1 (399) 444-5555",
      status: "Rejected",
    },
    {
      id: 8,
      name: "Sophia Gray",
      email: "sophia@gmail.com",
      address: "888 Aspen St",
      contact: "+1 (399) 999-0000",
      status: "Approved",
    },
    {
      id: 9,
      name: "Mason Black",
      email: "mason@gmail.com",
      address: "777 Cherry St",
      contact: "+1 (399) 888-7777",
      status: "Pending",
    },
    {
      id: 10,
      name: "Olivia Pink",
      email: "olivia@gmail.com",
      address: "999 Walnut St",
      contact: "+1 (399) 222-1111",
      status: "Approved",
    },
  ];

  const filterData=data.filter((d)=>d.status==='Approved')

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
    <div className=" bg-white py-10 px-10 rounded-xl ">
      <h1 className="text-black text-xl font-semibold text-left">
        Approved Application
      </h1>

      <div className="overflow-x-auto mt-10 border rounded-xl border-[#64748B]">
        <table className="min-w-full table-auto ">
          <thead>
            <tr className="bg-white  shadow-md border-b border-gray-50 w-full text-[#64748B] text-lg ">
              <th className="px-8 py-6 text-left">Name</th>
              <th className="px-8 py-6 text-left">Address</th>
              <th className="px-8 py-6 text-left">Contact</th>
              <th className="px-8 py-6 text-left">Status</th>
              <th className="px-8 py-6 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {filterData.map((item) => (
              <tr key={item.id} className="border-b">
                <td className="px-8 py-6">
                  <div className="flex flex-col items-start gap-2">
                    <p className="font-semibold text-[#020817]">{item.name}</p>
                    <p className="text-[#64748B]">{item.email}</p>
                  </div>
                </td>
                <td className="px-8 py-6">{item.address}</td>
                <td className="px-8 py-6 text-[#020817] font-semibold">
                  <p>{item.contact}</p>
                </td>
                <td className="px-8 py-6">
                  <span
                    className={`px-4 py-1 font-semibold rounded-r-full rounded-l-full ${
                      item.status === "Approved"
                        ? "bg-[#DBEFE2] text-[#26AF4A]"
                        : item.status === "Pending"
                          ? "bg-[#FEF3C7] text-[#D97706]"
                          : item.status === "Rejected"
                            ? "bg-[#FEE2E2] text-[#DC2626]"
                            : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="px-8 py-6 flex gap-3">
                  <button onClick={() => handleEdit(item.id)}>
                    <Image src="/edit.svg" alt="edit" width={20} height={20} />
                  </button>
                  <button onClick={() => handleView(item.id)}>
                    <Image src="/view.svg" alt="edit" width={20} height={20} />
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
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default page;
