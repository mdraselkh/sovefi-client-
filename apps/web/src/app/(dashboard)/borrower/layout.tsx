"use client";
import { Settings } from "lucide-react";
import { useSelector } from "react-redux";
// import { toast } from "sonner";
import { RootState } from "@/redux/store";
// import { useRouter } from "next/navigation";
// import { useEffect, useState } from "react";
import DashboardNavbar from "../superadmin/components/DashboardNavbar";
import SideBar from "./components/SideBar";


export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
//   const router = useRouter();
  const user = useSelector((state: RootState) => state.user.user);
//   const isAuthenticated = useSelector(
//     (state: RootState) => state.user.isAuthenticated
//   );

//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (!isAuthenticated || user?.role !== "LENDER") {
//       router.push("/sign-in");
//       toast.error("You do not have permission to access this page");
//     } else {
//       setLoading(false);
//     }
//   }, [isAuthenticated, user?.role, router]);

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-screen">
//         <div className="spinner">Loading...</div>
//       </div>
//     );
//   }

  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="lg:w-[430px] lg:flex hidden bg-[#2563EB] shadow-md">
        <SideBar user={user} />
      </aside>

      <div className="flex flex-col flex-1">
        <header className=" bg-white shadow-md">
          <DashboardNavbar />
        </header>

        <main className="flex-1 overflow-y-auto p-6 bg-[#F3F4F6] relative">
          {children}
          <div className=" absolute z-30 container mx-auto w-full px-10 lg:px-0 my-8 flex items-end justify-end top-3/4 right-5">
            <button className="rounded-full bg-[#4396C7] text-white p-4">
              <Settings size={35} />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
