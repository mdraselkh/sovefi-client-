'use client';
import Image from "next/image";
import React, { useState } from "react";
import BasicPlan from "./components/BasicPlan";
import SilverPlan from "./components/SilverPlan";
import GoldPlan from "./components/GoldPlan";

const Page = () => {
  const [activeTab, setActiveTab] = useState<string>("basic");

  return (
    <div className="bg-white py-10 px-10 rounded-xl">
      <h1 className="text-black text-xl font-semibold text-left">Manage Plans</h1>

      <div className="flex items-center w-full justify-between mt-5">
       
        <div className="flex items-center gap-5">
          <button
            onClick={() => setActiveTab("basic")}
            className={`text-lg font-medium ${
              activeTab === "basic" ? "text-[#2563EB]" : "text-black"
            }`}
          >
            Basic
          </button>
          <button
            onClick={() => setActiveTab("silver")}
            className={`text-lg font-medium ${
              activeTab === "silver" ? "text-[#2563EB]" : "text-black"
            }`}
          >
            Silver
          </button>
          <button
            onClick={() => setActiveTab("gold")}
            className={`text-lg font-medium ${
              activeTab === "gold" ? "text-[#2563EB]" : "text-black"
            }`}
          >
            Gold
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

         
          {/* <div className="flex items-center gap-3 px-3 py-2 border rounded-md">
            <Image src="/add-icon.svg" alt="send icon" width={20} height={20} />
            <button className="text-[#64748B]">Add User</button>
          </div> */}
        </div>
      </div>

     
      <div>
        {activeTab === "basic" && <BasicPlan />}
        {activeTab === "silver" && <SilverPlan/>}
        {activeTab === "gold" && <GoldPlan/>}
      </div>
    </div>
  );
};

export default Page;
