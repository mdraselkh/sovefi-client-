import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
  const socialLinks = [
    {
      path: "/facebook.png",
      link: "https://www.facebook.com",
    },

    {
      path: "/twitter.png",
      link: "https://www.twitter.com",
    },

    {
      path: "/instagram.png",
      link: "https://www.instagram.com",
    },
    {
      path: "/linkedin.png",
      link: "https://www.linkedin.com",
    },
  ];

  return (
    <footer className="mt-10 w-full bg-[#407BFF]/10 border-t border-gray-200 shadow-md">
      <div className="flex flex-col items-center justify-between gap-10 pt-20 py-10 container mx-auto">
        <div className="flex items-start flex-col md:flex-row justify-between w-full gap-10 px-5">
          <div className="flex flex-col items-start">
            <div className="w-[180px] h-[80px]">
              <Link href="/">
                <Image
                  src="/sovefi_navlogo.png"
                  alt="Sovefi Logo"
                  width={140}
                  height={40}
                  className="object-contain w-full h-full"
                  priority
                />
              </Link>
            </div>
            <div className=" w-[180px] flex flex-1 gap-4 items-center justify-center ">
              {socialLinks?.map((icon, index) => {
                return (
                  <Link
                    key={index}
                    href={icon?.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div key={index}>
                      <Image
                        width={25}
                        height={25}
                        src={icon?.path}
                        alt="logo"
                        className=""
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <span className="text-[#3D83FF] text-2xl font-semibold"> Auto</span>
            <Link href="/auto-loan#form-section" className="text-black hover:underline">
              {" "}
              Auto Refinance
            </Link>
            <Link href="/auto-loan#form-section" className="text-black hover:underline">
              {" "}
              Classic Car Financing
            </Link>
          </div>
          <div className="flex flex-col items-start gap-3">
            <span className="text-[#3D83FF] text-2xl font-semibold">
              {" "}
              Home Improvement
            </span>
            <Link href="/auto-loan#form-section" className="text-black hover:underline">
              {" "}
              Basement Remodal Loans
            </Link>
            <Link href="/auto-loan#form-section" className="text-black hover:underline">
              {" "}
              Home Improvement Loans
            </Link>
          </div>
          <div className="flex flex-col items-start gap-3">
            <span className="text-[#3D83FF] text-2xl font-semibold">
              {" "}
              Company Info
            </span>
            <Link href="/about" className="text-black hover:underline">
              {" "}
              About Us
            </Link>
            <Link href="/contact" className="text-black hover:underline">
              {" "}
              Contact
            </Link>
          </div>
          <div className="flex flex-col items-start justify-start gap-3">
            <Link href="/faq">
              <span className="text-[#3D83FF] text-2xl font-semibold">FAQ</span>
            </Link>
          </div>
        </div>
        <div className=" w-full flex  flex-col items-center justify-center gap-3">
          <p className="text-black">
            Designed & Managed By 
            <span className="font-semibold">Radyan-IT Inc, USA.</span>
          </p>
          <p className="text-black">© 2025 Sovefi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
