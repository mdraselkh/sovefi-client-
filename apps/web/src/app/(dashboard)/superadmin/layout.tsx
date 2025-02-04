"use client";
import { Settings } from "lucide-react";
import DashboardNavbar from "./components/DashboardNavbar";
import SideBar from "./components/SideBar";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const user = useSelector((state: RootState) => state.user.user);


  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="hidden  lg:w-[430px] lg:flex bg-[#2563EB] shadow-md">
        <SideBar user={user} />
      </aside>

      <div className="flex flex-col flex-1">
        <header className=" bg-white shadow-md">
          <DashboardNavbar />
        </header>

        <main className="flex-1 overflow-y-auto p-6 bg-[#F3F4F6] relative">
          {children}
          <div className=" absolute z-30 container mx-auto w-auto md:w-full px-10 lg:px-0 my-8 flex items-end justify-end top-3/4 right-5">
            <button className="rounded-full bg-[#4396C7] text-white p-4">
              <Settings size={35} />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
