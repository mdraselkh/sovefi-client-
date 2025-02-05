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
    <div className="flex min-h-screen bg-gray-100">
     
      <div className="hidden lg:flex lg:w-[430px] min-h-screen bottom-0 fixed left-0 top-0 z-50 bg-[#2563EB] shadow-md">
        <SideBar user={user} />
      </div>

      <div className="flex flex-col flex-1 lg:ml-[430px] min-h-screen w-full">
      
        <header className="sticky top-0 z-10 bg-white shadow-md">
          <DashboardNavbar />
        </header>

        <main className="flex-1 overflow-y-auto p-3 md:p-6 bg-[#F3F4F6] relative">
          {children}

          <div className="absolute z-20 container mx-auto w-auto md:w-full px-10 lg:px-0 my-8 flex items-end justify-end bottom-2 md:bottom-5 right-2">
            <button className="rounded-full bg-[#4396C7] text-white p-2 sm:p-4">
              <Settings size={35} />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
