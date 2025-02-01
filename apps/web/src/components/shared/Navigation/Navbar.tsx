"use client";
import { Button } from "@/components/ui/button";
import { RootState } from "@/redux/store";
import {  logout } from "@/redux/store/userSlice";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";


interface MenuItem {
  id: number;
  name: string;
  children: MenuChild[];
}

interface MenuChild {
  id: number;
  name: string;
  link?: string;
  onClick?: () => void;
  description?: string;
}

const Navbar = () => {
  const [activeItem, setActiveItem] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const dispatch = useDispatch();



  const user = useSelector((state: RootState) => state.user.user);
  const isAuthenticated = useSelector(
    (state: RootState) => state.user.isAuthenticated
  );
  const router = useRouter();

  const role = user?.role;
  console.log(role);

  const handleLogout = () => {
    dispatch(logout());
    router.push("/");
  };

  const getRoleBasedLink = (defaultLink: string): string => {
    switch (role) {
      case "SUPERADMIN":
        return `/superadmin/${defaultLink}`;
      case "LENDER":
        return `/lender/${defaultLink}`;
      case "BORROWER":
        return `/borrower/${defaultLink}`;
      default:
        return "/access-denied";
    }
  };

  const menuItems: MenuItem[] = [
    {
      id: 1,
      name: "Invest",
      children: [
        {
          id: 11,
          name: "Sovefi Invest",
          description:
            "Explore investment options with helpful tools and resources.",
          link: "/sovefi-invest",
        },
        {
          id: 12,
          name: "Resource",
          description: "Access a wide range of financial resources and guides.",
          link: "/resource",
        },
      ],
    },
    {
      id: 2,
      name: "Loan Products",
      children: [
        {
          id: 21,
          name: "Auto Loan",
          description:
            "Explore borrowing option for new or used cars. Try our helpful tools and....",
          link: "/auto-loan",
        },
        {
          id: 22,
          name: "Auto Insurance",
          description:
            "Sovefi is committed to providing affordable auto insurance rates.....",
          link: "/auto-insurance",
        },
      ],
    },
    {
      id: 3,
      name: "Account",
      children: isAuthenticated
        ? [
            {
              id: 31,
              name: "Dashboard",
              link: getRoleBasedLink("/dashboard"),
            },
            {
              id: 32,
              name: "Logout",
              onClick: handleLogout,
            },
          ]
        : [
            {
              id: 33,
              name: "Sign In",
              link: "/sign-in",
            },
            {
              id: 34,
              name: "Sign Up",
              link: "/sign-up",
            },
          ],
    },
  ];

  const getUserInitials = (email: string) => {
    return email.slice(0, 2).toUpperCase();
  };

  return (
    <div
      className="fixed top-0 right-0 left-0 bg-white shadow-sm z-50 py-1 px-5 h-28"
      style={{
        width: "calc(100vw - var(--removed-body-scroll-bar-size))",
      }}
    >
      <nav className="container mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-start justify-center py-2">
          <Link href="/">
            <Image
              src="/sovefi_navlogo.png"
              alt="Sovefi Logo"
              width={220}
              height={100}
              className="object-contain w-[150px] md:w-[220px] p-2 h-auto"
            />
          </Link>
        </div>

        {/* Hamburger Menu Icon for Mobile */}
        <div className="lg:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="p-1 bg-white rounded text-black"
          >
            {menuOpen ? (
              <X size={28} className="cursor-pointer" />
            ) : (
              <Menu size={28} className=" cursor-pointer" />
            )}
          </button>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center justify-between gap-10">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className="relative py-2 rounded-md text-black text-2xl font-bold cursor-pointer transition-all duration-300 ease-in-out"
              onMouseEnter={() => setActiveItem(item.id)}
              onMouseLeave={() => setActiveItem(null)}
            >
              <span className="flex items-center gap-3">
                <span
                  className={`hover:text-text-blue py-1 ${item.name === "Account" && "pl-6"} transition-all duration-300 ease-in-out`}
                >
                  {item?.name === "Account" && isAuthenticated ? "" : item.name}
                </span>
                {item.children &&
                  item?.name !== "Account" &&
                  (activeItem === item.id ? (
                    <Image
                      src="/arrow-up.png"
                      alt="arrow"
                      width={28}
                      height={28}
                      className="object-cover transition-all duration-300 "
                    />
                  ) : (
                    <Image
                      src="/arrow.png"
                      alt="arrow"
                      width={28}
                      height={28}
                      className="object-cover transition-all duration-300"
                    />
                  ))}
                {item?.name === "Account" && !isAuthenticated && (
                  <div className="w-[30px] h-[30px]">
                    <Image
                      src="/account.png"
                      alt="account"
                      width={28}
                      height={28}
                      className="object-cover w-full h-full"
                      priority
                    />
                  </div>
                )}
                {item?.name === "Account" && isAuthenticated && (
                  <span className="rounded-full bg-gray-500 text-white w-14 h-14 flex items-center justify-center p-1">
                    {user?.email ? getUserInitials(user.email) : "SO"}
                  </span>
                )}
              </span>

              {/* Dropdown Menu */}
              {item.children && activeItem === item.id && (
                <div
                  className={`absolute top-full ${
                    item.name === "Account"
                      ? "w-[160px] h-auto gap-1 py-7"
                      : "w-[230px] h-[235px] gap-5 pt-7 py-0 left-0"
                  } bg-white border border-gray-100 shadow-lg px-2 flex flex-col items-start transition-all duration-300 ease-in-out`}
                >
                  {item.children.map((child) => (
                    <div
                      key={child.id}
                      className="w-full  hover:bg-gray-100 py-1 rounded-md px-6 transition-all duration-300"
                    >
                      {child.link ? (
                        <Link href={child.link} className="w-full">
                          <p className="text-lg text-[#5E6670] hover:text-[#2563EB] font-semibold">
                            {child.name}
                          </p>
                          {child.description && (
                            <p className="mt-1 text-xs text-text-gray ">
                              {child.description}
                            </p>
                          )}
                        </Link>
                      ) : (
                        <button onClick={child.onClick} className="w-full">
                          <p className="text-lg text-left text-[#5E6670] hover:text-[#2563EB] font-semibold">
                            {child.name}
                          </p>
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="flex items-center gap-6">
            <Link href="/auto-loan#upper-form">
              <Button
                variant="primary"
                size="primary_md"
                className="rounded-md bg-[#2563EB] font-medium p-2"
              >
                Apply Now
              </Button>
            </Link>
          </div>
        </div>

        {/* Mobile Sidebar */}
        <div
          className={`fixed h-full top-0 right-0 w-4/5 sm:w-3/5 min-h-screen bg-white shadow-lg z-50 transition-transform duration-500 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="p-5 flex justify-between items-center border-b">
            <span className="text-lg font-bold">Menu</span>
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="p-1 bg-gray-200 rounded text-black"
            >
              <X size={28} />
            </button>
          </div>
          <div className="p-5 w-full">
            {menuItems.map((item) => (
              <div key={item.id} className="text-[24px] font-bold py-3">
                <div
                  className="flex items-center justify-between cursor-pointer "
                  onClick={() =>
                    setActiveItem(activeItem === item.id ? null : item.id)
                  }
                >
                  <span>{item.name}</span>
                  {item.children &&
                    (activeItem === item.id ? (
                      <Image
                        src="/arrow.png"
                        alt="arrow"
                        width={20}
                        height={20}
                        className="object-cover hover:rotate-180 transition-all duration-300"
                      />
                    ) : (
                      <Image
                        src="/arrow.png"
                        alt="arrow"
                        width={20}
                        height={20}
                        className="object-cover"
                      />
                    ))}
                </div>

                {/* Mobile Dropdown Menu */}
                {item.children && activeItem === item.id && (
                  <div className="mt-2 pl-5">
                    {item.children.map((child) => (
                      <Link
                        key={child.id}
                        href={child.link || "#"}
                        className="block py-1 hover:text-text-blue text-base font-normal"
                        onClick={() => setMenuOpen(false)}
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="py-5">
              <Link href="/auto-loan#upper-form">
                <Button
                  variant="primary"
                  size="primary_md"
                  className="rounded-md bg-[#2563EB] font-medium p-2"
                >
                  Apply Now
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Overlay */}
        {menuOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 min-h-screen"
            onClick={() => setMenuOpen(false)}
          ></div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;
