"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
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
  fullName?: string;
};

const SideBar: React.FC<{ user?: User | null }> = ({ user }) => {
  const router = useRouter();
  const pathname = usePathname();
  const [activeMenu, setActiveMenu] = useState<number | null>(null);
  const [activeChildId, setActiveChildId] = useState<number | null>(null);
  const [loadedUser, setLoadedUser] = useState<User | null>(null);

  useEffect(() => {
    if (user) {
      setLoadedUser(user);
    }
  }, [user]);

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
      path: "/lender/dashboard",
    },
    {
      id: 3,
      title: "Inbox",
      icon: "/inbox-icon.png",
      path: "/lender/inbox",
    },
    
    {
      id: 4,
      title: "Investment Application",
      icon: "/invest-icon.png",
      children: [
        {
          id: 41,
          title: "Pending Application",
          path: "/lender/investment/pending-application",
        },
        {
          id: 42,
          title: "Approved Application",
          path: "/lender/investment/approved-application",
        },
        {
          id: 43,
          title: "Balances",
          path: "/lender/investment/balances",
        },

        {
          id: 44,
          title: "Recurring Investments",
          path: "/lender/investment/recurring-investments",
        },
      ],
    },

    {
      id: 5,
      title: "Transfer",
      icon: "/transfer-icon.png",
      children: [
        {
          id: 51,
          title: "Deposits",
          path: "/lender/transfer/deposits",
        },
        {
          id: 52,
          title: "Withdrawals",
          path: "/lender/transfer/withdrawals",
        },
        {
          id: 53,
          title: "Account Transfer",
          path: "/lender/transfer/account-transfer",
        },
      ],
    },

    
    {
      id: 6,
      title: "Profile",
      icon: "/profile-icon.png",
      path: "/lender/profile",
    },
    {
      id: 7,
      title: "Logout",
      icon: "/logout-icon.png",
      path: "/sign-in",
    },
  ];


  const dispatch = useDispatch();
  const handleMenuClick = (id: number, path?: string) => {
    if (id === 7) {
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

  console.log(loadedUser);

  return (
    <div className="p-5 w-full h-full overflow-y-auto">
      <div className="w-full flex flex-col gap-3 items-center justify-center mb-5">
        <Image
          src="/user-icon.png"
          alt="profile"
          width={100}
          height={100}
          className="object-cover w-16 h-16"
        />

        {loadedUser ? (
          <div className="flex flex-col items-center justify-center gap-2">
            <p className="text-lg text-gray-100">{loadedUser?.email}</p>
            <p className=" text-white font-semibold px-2 rounded-l-full rounded-r-full bg-slate-400">
              {loadedUser?.role}
            </p>
          </div>
        ) : (
          <p>Loading...</p>
        )}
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
                  pathname === item.path || activeMenu === item.id ? " text-white" : "text-black"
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
                        pathname=== child.path || activeChildId === child.id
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
