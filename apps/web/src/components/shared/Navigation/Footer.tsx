import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
  const socialLinks = [
    {
      path: "/fb.png",
      link: "",
    },
    {
      path: "/msg.png",
      link: "",
    },
    {
      path: "/twitter.png",
      link: "",
    },
    {
      path: "/in.png",
      link: "",
    },
    {
      path: "/instagram.png",
      link: "",
    },
  ];

  return (
    <footer className="mt-10 w-full bg-bg-footer">
      <div className="flex flex-col items-center justify-between gap-16 pt-20 py-10 container mx-auto">
        <div className="flex items-start flex-col md:flex-row justify-between w-full gap-10 px-5">
          <div className="flex flex-col items-start gap-5">
            <Link href="/">
              <Image
                src="/logo.png"
                alt="Sovefi Logo"
                width={100}
                height={100}
                className="object-cover w-[140px]"
              />
            </Link>
            <div className="flex flex-1 gap-2 items-center justify-center ">
              {socialLinks?.map((icon, index) => {
                return (
                  <Link key={index} href={icon?.link} target="_blank">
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
            <span className="text-text-blue text-lg font-semibold"> Auto</span>
            <Link href="#" className="text-text-gray">
              {" "}
              Auto Refinance
            </Link>
            <Link href="#" className="text-text-gray">
              {" "}
              Classic Car Financing
            </Link>
          </div>
          <div className="flex flex-col items-start gap-3">
            <span className="text-text-blue text-lg font-semibold"> Home Improvement</span>
            <Link href="#" className="text-text-gray">
              {" "}
              Basement Remodal Loans
            </Link>
            <Link href="#" className="text-text-gray">
              {" "}
              Home Improvement Loans
            </Link>
          </div>
          <div className="flex flex-col items-start gap-3">
            <span className="text-text-blue text-lg font-semibold"> Company Info</span>
            <Link href="#" className="text-text-gray">
              {" "}
              Basement Remodal Loans
            </Link>
            <Link href="#" className="text-text-gray">
              {" "}
              Home Improvement Loans
            </Link>
          </div>
          <div className="flex flex-col items-start justify-start gap-3">
            <span className="text-text-blue text-lg font-semibold">FAQ</span>
           
          </div>
        </div>
        <div className="flex flex-col items-center justify-center gap-4">
          <p className="text-[#F2EBEB]">
            Designed & Managed By Radyan-IT Inc, USA.
          </p>
          <p className="text-[#F2EBEB]">© 2025 Sovefi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
