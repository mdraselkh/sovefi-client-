"use client";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

const Navbar = () => {
  const [activeItem, setActiveItem] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState<boolean>(false); // For mobile menu toggle

  const menuItems = [
    {
      id: 1,
      name: "Loan Products",
      active: false,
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
      active: false,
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
      active: false,
      link: "/account",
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
              width={100}
              height={100}
              className="object-cover w-[140px]"
            />
          </Link>
        </div>

        {/* Hamburger Menu Icon for Mobile */}
        <div className="lg:hidden">
          {menuOpen ? (
            <X
              size={28}
              className="text-white cursor-pointer"
              onClick={() => setMenuOpen(false)}
            />
          ) : (
            <Menu
              size={28}
              className="text-white cursor-pointer"
              onClick={() => setMenuOpen(true)}
            />
          )}
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex w-2/3 items-center justify-between">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className={`relative px-4 py-2 rounded-md ${
                item.active ? "text-text-blue" : "text-white"
              } text-[26px] font-bold cursor-pointer transition-all duration-300`}
              onMouseEnter={() => item.children && setActiveItem(item.id)}
              onMouseLeave={() => setActiveItem(null)}
              onClick={() => (item.active = true)}
            >
              {item.link ? (
                <Link
                  href={item.link}
                  className="hover:text-text-blue py-1 transition-all duration-300"
                >
                  {item.name}
                </Link>
              ) : (
                <span className="flex items-center gap-2">
                  <span className="hover:text-text-blue py-1 transition-all duration-500">
                    {item.name}
                  </span>
                  {item.children &&
                    (activeItem === item.id ? (
                      <ChevronUp size={28} />
                    ) : (
                      <ChevronDown size={28} />
                    ))}
                </span>
              )}

              {/* Dropdown Menu */}
              {item.children && activeItem === item.id && (
                <div className="absolute top-full left-0 mt-1 w-[230px] h-[235px] bg-white shadow-lg px-2 pt-7 flex flex-col items-start gap-5 transition-all duration-300">
                  {item.children.map((child) => (
                    <Link
                      key={child.id}
                      href={child.link}
                      className="hover:bg-gray-100 py-1 rounded-md px-6 transition-all duration-300"
                    >
                      <p className="text-base text-[#5E6670] font-semibold">
                        {child.name}
                      </p>
                      <p className="mt-1 text-xs text-text-gray">
                        {child.description}
                      </p>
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

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-lg py-5 px-5 flex flex-col gap-5">
            {menuItems.map((item) => (
              <div key={item.id} className="text-[20px] font-bold">
                {item.link ? (
                  <Link
                    href={item.link}
                    className="hover:text-text-blue py-1 transition-all duration-300 block"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ) : (
                  <div>
                    <div
                      className="flex items-center justify-between cursor-pointer"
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
                            className="block py-1 hover:text-text-blue"
                            onClick={() => setMenuOpen(false)}
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    )}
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
        )}
      </nav>
    </div>
  );
};

export default Navbar;
