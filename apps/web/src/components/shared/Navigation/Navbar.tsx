"use client";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

interface MenuItem {
  id: number;
  name: string;
  children: MenuChild[];
}

interface MenuChild {
  id: number;
  name: string;
  link: string;
  description?: string;
}

const Navbar = () => {
  const [activeItem, setActiveItem] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  const menuItems: MenuItem[] = [
    {
      id: 1,
      name: "Loan Products",
      children: [
        {
          id: 11,
          name: "Auto Loan",
          description:
            "Explore borrowing option for new or used cars. Try our helpful tools and....",
          link: "/auto-loan",
        },
        {
          id: 12,
          name: "Auto Insurance",
          description:
            "Sovefi is committed to providing affordable auto insurance rates.....",
          link: "/auto-insurance",
        },
      ],
    },
    {
      id: 2,
      name: "Invest",
      children: [
        {
          id: 21,
          name: "Sovefi Invest",
          description:
            "Explore investment options with helpful tools and resources.",
          link: "/sovefi-invest",
        },
        {
          id: 22,
          name: "Resource",
          description: "Access a wide range of financial resources and guides.",
          link: "/resource",
        },
      ],
    },
    {
      id: 3,
      name: "Account",
      children: [
        {
          id: 31,
          name: "Sign In",
          link: "/sign-in",
        },
        {
          id: 32,
          name: "Sign Up",
          link: "/sign-up",
        },
      ],
    },
  ];

  return (
    <div className="fixed top-0 left-0 right-0 py-4 px-5 bg-gradient-to-l from-[#D9D9D9]/70 to-[#ADADAD]/50 backdrop-blur-lg shadow-md z-50">
      <nav className="container mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="w-1/3 flex items-start">
          <Link href="/">
            <Image
              src="/logo.png"
              alt="Sovefi Logo"
              width={140}
              height={40}
              className="object-cover"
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
        <div className="hidden lg:flex w-2/3 items-center justify-between">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className="relative px-4 py-2 rounded-md text-white text-2xl xl:text-3xl font-bold cursor-pointer transition-all duration-300 ease-in-out"
              onMouseEnter={() => setActiveItem(item.id)}
              onMouseLeave={() => setActiveItem(null)}
            >
              <span className="flex items-center gap-2">
                <span className="hover:text-text-blue py-1 transition-all duration-300 ease-in-out">
                  {item.name}
                </span>
                {item.children &&
                  item.name !== "Account" &&
                  (activeItem === item.id ? (
                    <ChevronUp size={28} />
                  ) : (
                    <ChevronDown size={28} />
                  ))}
              </span>

              {/* Dropdown Menu */}
              {item.children && activeItem === item.id && (
                <div
                  className={`absolute top-full ${
                    item.name === "Account"
                      ? "w-auto h-auto gap-1 py-7 left-5"
                      : "w-[230px] h-[235px] gap-5 pt-7 py-0 left-0"
                  } bg-white shadow-lg px-2 flex flex-col items-start transition-all duration-300 ease-in-out`}
                >
                  {item.children.map((child) => (
                    <Link
                      key={child.id}
                      href={child.link}
                      className="w-full hover:bg-gray-100 py-1 rounded-md px-6 transition-all duration-300"
                    >
                      <p className="text-base text-[#5E6670] font-semibold">
                        {child.name}
                      </p>
                      {child.description && (
                        <p className="mt-1 text-xs text-text-gray">
                          {child.description}
                        </p>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link href="#">
            <Button variant="primary" size="primary_md">
              Apply Now
            </Button>
          </Link>
        </div>

        {/* Mobile Sidebar */}
        <div
          className={`fixed top-0 right-0 w-4/5 sm:w-3/5 min-h-screen bg-white shadow-lg z-50 transition-transform duration-500 ${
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
          <div className="p-5">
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
                      <ChevronUp size={20} />
                    ) : (
                      <ChevronDown size={20} />
                    ))}
                </div>

                {/* Mobile Dropdown Menu */}
                {item.children && activeItem === item.id && (
                  <div className="mt-2 pl-5">
                    {item.children.map((child) => (
                      <Link
                        key={child.id}
                        href={child.link}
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
            <Link href="#">
              <Button variant="primary" size="primary_md">
                Apply Now
              </Button>
            </Link>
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
