"use client";
import Image from "next/image";
import React, { useState } from "react";
import AllUsers from "./components/AllUsers";
import Lender from "./components/Lender";
import Borrower from "./components/Borrower";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Calendar1Icon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Modal } from "@/components/ui/Modal";
import AddUserModal from "./components/AddUserModal";

const Page = () => {
  const [activeTab, setActiveTab] = useState<string>("allusers");
  const [searchData, setSearchData] = useState<string>("");
  const [filterData, setFilterData] = useState<string | null>(null);

  const [date, setDate] = React.useState<Date>();
  const [open, setOpen] = useState(false);

  const handleChange = () => {
    setOpen(true);
  };

  const handleCloseModal = () => {
    setOpen(false);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchData(e.target.value);
  };

  const handleDateFilter = (selectedDate: Date | undefined) => {
    if (selectedDate) {
      setDate(selectedDate);
      setFilterData(format(selectedDate, "yyyy-MM-dd"));
    } else {
      setDate(undefined);
      setFilterData(null);
    }
  };

  const [isUserUpdated, setIsUserUpdate] = useState(false);

  const handleAddUser = () => {
    setIsUserUpdate(true);
  };

  return (
    <>
      <div className="bg-white p-4 md:p-10 rounded-xl">
        <h1 className="text-black text-xl font-semibold text-left">
          Manage Users
        </h1>

        <div className="flex flex-wrap items-center w-full justify-between mt-5">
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

          <div className="flex flex-wrap mt-4 2xl:mt-0 items-center gap-3">
            {/* Search */}
            <div className="flex items-center gap-3 px-3 py-3 border rounded-md">
              <Image
                src="/search.png"
                alt="search icon"
                width={20}
                height={20}
              />
              <input
                id="search"
                name="search"
                type="text"
                placeholder="Search"
                className="bg-transparent focus:outline-none text-black"
                value={searchData}
                onChange={handleSearch}
              />
            </div>

            <div className="flex flex-col items-start gap-3 ">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-[240px] justify-start text-left font-normal",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <Calendar1Icon />
                    {date ? format(date, "PPP") : <span>Filter By Date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={handleDateFilter}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <button
              onClick={handleChange}
              className="flex items-center gap-3 px-3 py-3 border rounded-md"
            >
              <Image
                src="/add-icon.svg"
                alt="send icon"
                width={20}
                height={20}
              />
              <p className="text-[#64748B]">Add User</p>
            </button>
          </div>
        </div>

        {/* <div className="overflow-x-auto"> */}
          {activeTab === "allusers" && (
            <AllUsers
              searchData={searchData}
              filterData={filterData}
              isUserUpdated={isUserUpdated}
            />
          )}
          {activeTab === "lender" && (
            <Lender searchData={searchData} filterData={filterData} />
          )}
          {activeTab === "borrower" && (
            <Borrower searchData={searchData} filterData={filterData} />
          )}
        {/* </div> */}
      </div>
      <Modal isOpen={open} onClose={handleCloseModal} title="Add User">
        <AddUserModal onClose={handleCloseModal} userUpdate={handleAddUser} />
      </Modal>
    </>
  );
};

export default Page;
