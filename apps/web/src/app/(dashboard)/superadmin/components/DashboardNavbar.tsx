"use client";
import Image from "next/image";
import React, { useState } from "react";
import SideBar from "./SideBar";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

const DashboardNavbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const user = useSelector((state: RootState) => state.user.user);

  return (
    <div className="flex py-2 px-4 items-center justify-between w-full ">
      <div className="w-40">
        <Image
          src="/sovefi_navlogo.png"
          alt="Sovefi Logo"
          width={140}
          height={40}
          className="object-contain w-full h-full"
          priority
        />
      </div>
      <div className="flex items-center justify-between gap-24 py-2">
        <div className="h-full w-[360px] hidden md:flex items-center justify-between p-3 rounded-l-full rounded-r-full bg-[#74767B52]">
          <div className="flex items-start gap-4">
            <Image
              src="/search-menu.png"
              alt="search menu"
              width={24}
              height={24}
              className="object-contain"
            />
            <input
              id="search"
              type="text"
              placeholder="Search Here"
              className="bg-transparent border-none w-full focus:outline-none"
            />
          </div>
          <Image
            src="/search.png"
            alt="search "
            width={24}
            height={24}
            className="object-contain"
          />
        </div>
        <div className="flex items-center gap-8">
          <Image
            src="/box.png"
            alt="box"
            width={30}
            height={30}
            className="object-contain"
          />
          <div className="w-12 h-12 md:w-16 md:h-16 flex items-center justify-center rounded-full bg-[#74767B52]">
            <Image
              src="/notification.png"
              alt="notification"
              width={24}
              height={24}
              className="object-contain"
            />
          </div>
          <div
            className="w-12 h-12 lg:hidden flex items-center justify-center rounded bg-[#74767B52]"
            onClick={() => setIsMobileOpen(true)}
          >
            <Image
              src="/search-menu.png"
              alt="menu"
              width={28}
              height={28}
              className="object-contain"
            />
          </div>
        </div>
      </div>
      {isMobileOpen && (
        <>
          <div
            className="fixed inset-0 bg-black opacity-50 z-40"
            onClick={() => setIsMobileOpen(false)}
          ></div>

          <div className="fixed top-0 right-0 w-[60%] sm:w-[400px] bg-[#2563EB] h-full shadow-md z-50 transition-transform transform translate-x-0">
            <SideBar user={user} />
            <button
              className="absolute top-4 right-4 text-white text-4xl"
              onClick={() => setIsMobileOpen(false)}
            >
              &times;
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default DashboardNavbar;
