"use client";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import SignInForm from "../components/SignInForm";
import SignUpForm from "../components/SignUpForm";

const SignInPage = () => {
  const pathname = usePathname();
  const isSignIn = pathname?.startsWith("/sign-in");
  const [activeTab, setActiveTab] = useState<"sign-in" | "sign-up">("sign-in");
  console.log(isSignIn);

  useEffect(() => {
    if (isSignIn) {
      setActiveTab("sign-in");
    } else {
      setActiveTab("sign-up");
    }
  }, [isSignIn]);

  const handleTabClick = (tab: "sign-in" | "sign-up") => {
    setActiveTab(tab);
  };

  return (
    <div className="container mx-auto max-w-7xl mt-28 pt-16 pb-10">
      <div className=" border p-8 flex flex-col items-center rounded-lg justify-center gap-7">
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
        <Suspense fallback={<div>Loading...</div>}>
          {activeTab === "sign-in" && <SignInForm />}
        </Suspense>
        {activeTab === "sign-up" && <SignUpForm />}
      </div>
    </div>
  );
};

export default SignInPage;
