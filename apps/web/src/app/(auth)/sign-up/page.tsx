"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import SignInForm from "../components/SignInForm";
import SignUpForm from "../components/SignUpForm";

const SignUpPage = () => {
  const pathname = usePathname();
  const isSignUp = pathname?.startsWith("/sign-up");
  const [activeTab, setActiveTab] = useState<"sign-in" | "sign-up">("sign-up");
  console.log(isSignUp);

  useEffect(() => {
    if (isSignUp) {
      setActiveTab("sign-up");
    } else {
      setActiveTab("sign-in");
    }
  }, [isSignUp]);

  const handleTabClick = (tab: "sign-in" | "sign-up") => {
    setActiveTab(tab);
  };

  return (
    <div className="container mx-auto max-w-7xl mt-28 pt-16 pb-10 px-5 xl:px-0">
      <div className=" border p-4 md:p-8 flex flex-col items-center rounded-lg justify-center gap-7">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold">
          Welcome
        </h1>
        <div className="flex w-full justify-center p-1 rounded-md bg-[#0000003D]">
          <button
            onClick={() => handleTabClick("sign-in")}
            className={`text-lg font-semibold w-full ${
              activeTab === "sign-in"
                ? "text-white rounded-md p-4 bg-[#2563EB]"
                : "text-white"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => handleTabClick("sign-up")}
            className={`text-lg font-semibold w-full ${
              activeTab === "sign-up"
                ? "text-white rounded-md p-4 bg-[#2563EB]"
                : "text-white"
            }`}
          >
            Sign Up
          </button>
        </div>
        
        {activeTab === "sign-in" && <SignInForm />}
        {activeTab === "sign-up" && <SignUpForm />}
      </div>
    </div>
  );
};

export default SignUpPage;
