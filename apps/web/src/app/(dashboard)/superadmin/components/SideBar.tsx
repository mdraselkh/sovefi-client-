"use client";
import Image from "next/image";
import React, { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { logout } from "@/redux/store/userSlice";

type MenuItem = {
  id: number;
  title: string;
  icon?: string;
  path?: string;
  children?: MenuItem[];
};
type User = {
  email: string;
  role: string;
};

const SideBar: React.FC<{ user?: User | null }> = ({ user }) => {
  const router = useRouter();
  const [activeMenu, setActiveMenu] = useState<number | null>(null);
  const [activeChildId, setActiveChildId] = useState<number | null>(null);
  // const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  const menuItems: MenuItem[] = [
    {
      id: 1,
      title: "Home",
      icon: "/home-icon.png",
      path: "/",
    },
    {
      id: 2,
      title: "Dashboard",
      icon: "/dashboard-icon.png",
      path: "/superadmin/dashboard",
    },
    {
      id: 3,
      title: "Profile",
      icon: "/profile-icon.png",
      path: "/superadmin/profile",
    },

    {
      id: 4,
      title: "Loan Application",
      icon: "/loan-icon.png",
      children: [
        {
          id: 41,
          title: "Pending Loan Application",
          path: "/superadmin/loan-application/pending-loan",
        },
        {
          id: 42,
          title: "Approved Loan Application",
          path: "/superadmin/loan-application/approved-loan",
        },
      ],
    },
    {
      id: 5,
      title: "Investment",
      icon: "/invest-icon.png",
      children: [
        {
          id: 51,
          title: "Pending Application",
          path: "/superadmin/investment/pending-application",
        },
        {
          id: 52,
          title: "Approved Application",
          path: "/superadmin/investment/approved-application",
        },
        {
          id: 53,
          title: "Balances",
          path: "/superadmin/investment/balances",
        },
        {
          id: 54,
          title: "Recurring Investments",
          path: "/superadmin/investment/recurring-investments",
        },
      ],
    },
    {
      id: 6,
      title: "Borrower",
      icon: "/borrower-icon.png",
      children: [
        {
          id: 61,
          title: "Deposits",
          path: "/superadmin/deposits",
        },
        {
          id: 62,
          title: "Withdrawals",
          path: "/superadmin/withdrawals",
        },
      ],
    },
    {
      id: 7,
      title: "Transfer",
      icon: "/transfer-icon.png",
      children: [
        {
          id: 71,
          title: "Transfer",
          path: "/superadmin/transfer",
        },
      ],
    },
    {
      id: 8,
      title: "Plans",
      icon: "/plan.png",
      path: "/superadmin/plans",
    },
    {
      id: 9,
      title: "Users",
      icon: "/users-icon.png",
      path: "/superadmin/users",
    },
    {
      id: 10,
      title: "Inbox",
      icon: "/inbox-icon.png",
      path: "/superadmin/inbox",
    },
    {
      id: 11,
      title: "Logout",
      icon: "/logout-icon.png",
      path: "/sign-in",
    },
  ];

  // const handleMenuClick = (id: number, path?: string) => {
  //   setActiveMenu(activeMenu === id ? null : id);
  //   setActiveChildId(null);
  //   if (path) {
  //     router.push(path);
  //   }
  // };
  const dispatch=useDispatch();
  const handleMenuClick = (id: number, path?: string) => {
    if (id === 11) {
      dispatch(logout());
      router.push("/sign-in");
    } else {
      setActiveMenu(activeMenu === id ? null : id);
      setActiveChildId(null);
      if (path) router.push(path);
    }
  };

  const handleChildClick = (childId: number, path?: string) => {
    setActiveChildId(childId);
    if (path) {
      router.push(path);
    }
  };

  return (
    <div className="p-5 h-full overflow-y-auto">
      <div className="w-full flex flex-col gap-3 items-center justify-center mb-5">
        <Image
          src="/user-icon.png"
          alt="profile"
          width={100}
          height={100}
          className="object-cover w-16 h-16"
        />

        {user && <p className="text-lg text-gray-100">{user.email}</p>}
      </div>
      <div className="px-6 py-2">
        <h2 className="text-lg font-semibold mb-3 text-white">Menu</h2>
        <div className="flex flex-col items-start">
          {/* Menu List */}
          {menuItems.map((item) => (
            <div key={item.id} className="w-full">
              <div
                onClick={() => handleMenuClick(item.id, item.path)}
                className={`flex items-center justify-between w-full  py-3 cursor-pointer rounded-lg ${
                  activeMenu === item.id ? " text-white" : "text-black"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Image
                    src={item.icon ?? "/default-icon.png"}
                    alt={item.title}
                    width={50}
                    height={50}
                    className="object-contain"
                  />
                  <span>{item.title}</span>
                </div>
                {item.children && (
                  <ChevronDown
                    className={`transition-transform text-white ${
                      activeMenu === item.id ? "rotate-180" : "rotate-0"
                    }`}
                  />
                )}
              </div>

              {item.children && activeMenu === item.id && (
                <div className="ml-6 mt-2">
                  {item.children.map((child) => (
                    <div
                      key={child.id}
                      onClick={() => handleChildClick(child.id, child.path)}
                      className={`px-4 flex items-center gap-2 py-2 rounded-lg cursor-pointer ${
                        activeChildId === child.id
                          ? "text-white "
                          : "text-black"
                      }`}
                    >
                      <ChevronRight className="text-white" size={20} />{" "}
                      {child.title}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SideBar;
