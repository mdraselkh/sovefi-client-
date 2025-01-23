'use client';
import Image from "next/image";
import React, { useState } from "react";
import AllUsers from "./components/AllUsers";
import Lender from "./components/Lender";
import Borrower from "./components/Borrower";

const Page = () => {
  const [activeTab, setActiveTab] = useState<string>("allusers");

  return (
    <div className="bg-white py-10 px-10 rounded-xl">
      <h1 className="text-black text-xl font-semibold text-left">Manage Users</h1>

      <div className="flex items-center w-full justify-between mt-5">
       
        <div className="flex items-center gap-5">
          <button
            onClick={() => setActiveTab("allusers")}
            className={`text-lg font-medium ${
              activeTab === "allusers" ? "text-[#2563EB]" : "text-black"
            }`}
          >
            All Users
          </button>
          <button
            onClick={() => setActiveTab("lender")}
            className={`text-lg font-medium ${
              activeTab === "lender" ? "text-[#2563EB]" : "text-black"
            }`}
          >
            Lender
          </button>
          <button
            onClick={() => setActiveTab("borrower")}
            className={`text-lg font-medium ${
              activeTab === "borrower" ? "text-[#2563EB]" : "text-black"
            }`}
          >
            Borrower
          </button>
        </div>

        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="flex items-center gap-3 px-3 py-2 border rounded-md">
            <Image src="/search.png" alt="search icon" width={20} height={20} />
            <input
              id="search"
              name="search"
              type="text"
              placeholder="Search"
              className="bg-transparent focus:outline-none text-black"
            />
          </div>

          
          <div className="flex items-center gap-3 px-3 py-2 border rounded-md">
            <Image src="/filter.svg" alt="filter icon" width={20} height={20} />
            <button className=" text-[#64748B]">Filters</button>
          </div>

         
          <div className="flex items-center gap-3 px-3 py-2 border rounded-md">
            <Image src="/add-icon.svg" alt="send icon" width={20} height={20} />
            <button className="text-[#64748B]">Add User</button>
          </div>
        </div>
      </div>

     
      <div>
        {activeTab === "allusers" && <AllUsers />}
        {activeTab === "lender" && <Lender/>}
        {activeTab === "borrower" && <Borrower/>}
      </div>
    </div>
  );
};

export default Page;
