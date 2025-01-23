import { Settings } from "lucide-react";
import DashboardNavbar from "./components/DashboardNavbar";
import SideBar from "./components/SideBar";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="w-[430px] bg-[#2563EB] shadow-md">
        <SideBar />
      </aside>

      <div className="flex flex-col flex-1">
        <header className=" bg-white shadow-md">
          <DashboardNavbar />
        </header>

        <main className="flex-1 overflow-y-auto p-6 bg-[#F3F4F6] relative">
          {children}
          <div className=" absolute z-40 container mx-auto w-full px-10 lg:px-0 my-8 flex items-end justify-end top-3/4 right-5">
            <button className="rounded-full bg-[#4396C7] text-white p-4">
              <Settings size={35} />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
