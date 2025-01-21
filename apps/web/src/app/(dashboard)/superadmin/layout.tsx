import DashboardNavbar from "./components/DashboardNavbar";
import SideBar from "./components/SideBar";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex h-screen bg-gray-100">
     
      <aside className="w-64 bg-[#2563EB] shadow-md">
        <SideBar />
      </aside>

     
      <div className="flex flex-col flex-1">
       
        <header className="h-16 bg-white shadow-md flex items-center px-4">
          <DashboardNavbar />
        </header>

       
        <main className="flex-1 overflow-y-auto p-6 bg-[#F3F4F6]">
          {children}
        </main>
      </div>
    </div>
  );
}
