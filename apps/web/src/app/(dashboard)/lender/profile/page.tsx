"use client";
import { RootState } from "@/redux/store";
import { CalendarDays, Link2, MapPin } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Link from "next/link";
import LoadingSpinner from "../../components/LoadingSpinner";

type User = {
  email: string;
  role: string;
  fullName?:string;
};

const Profile = () => {
  const user = useSelector((state: RootState) => state.user.user);
    const [loadUser, setLoadUser] = useState<User | null>(null);
  
    const [isClient, setIsClient] = useState(false);
  
    useEffect(() => {
      setIsClient(true); 
      if (user) {
        setLoadUser(user);
      }
    }, [user]);
  
    if (!isClient) {
      return <LoadingSpinner/>;
    }

    console.log(loadUser);

  return (
    <div className="p-10 bg-white min-h-screen">
      <div className="flex items-start justify-center gap-5 py-4">
        <Image
          src="/user-icon.png"
          alt="profile"
          width={80}
          height={80}
          className="w-20 h-20 sm:w-28 sm:h-28 object-cover"
        />
        <div className="flex flex-col items-start gap-1">
          <p className="text-2xl font-semibold text-[#020817]">
            {user?.fullName}
          </p>
          <p className="text-lg font-semibold text-[#a1a1a3]">{user?.email}</p>
          <p
            className={`py-1 rounded-l-full rounded-r-full px-4 ${
              user?.role === "BORROWER"
                ? "bg-[#DBEFE2] text-[#26AF4A]"
                : user?.role === "LENDER"
                  ? "bg-[#E5EBFD] text-[#162176]"
                  : user?.role === "SUPERADMIN"
                    ? "bg-[#e4f3f8] text-[#2b85b1]"
                    : "bg-gray-200 text-gray-700"
            }`}
          >
            {user?.role}
          </p>
          <button className="mt-5 px-4 py-3 bg-[#2563EB] rounded-lg text-white">
            Edit Profile
          </button>
        </div>
      </div>
      <div className="py-4 flex flex-col sm:flex-row items-start justify-start gap-5 sm:justify-between ">
        <div className="flex flex-col items-start gap-1">
          <h3 className="text-black font-semibold text-xl">About</h3>
          <p className="mt-2">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi,
            nisi?
          </p>
          <p className="mt-2 flex items-center gap-1 text-text-graylight">
            <MapPin /> Dhaka
          </p>
          <p className="flex items-center gap-1 text-text-graylight">
            <Link2 /> {loadUser?.fullName?.toLowerCase() || "loading"}.com
          </p>
          <p className="flex items-center gap-1 text-text-graylight">
            <CalendarDays /> Joined January 2025
          </p>
        </div>
        <div className="flex flex-col items-start sm:items-end gap-10">
          <div className="flex flex-col items-start gap-2 w-52">
            <h3 className="text-black font-semibold text-xl">Stats</h3>
            <div className="flex items-center justify-between w-full">
            <p>Investment Post</p> <p>01</p>
            </div>
            <span className="flex items-center justify-between w-full">
              <p>Total Investment</p> <p>$10,000</p>
            </span>
            <span className="flex items-center justify-between w-full">
              <p>Following</p> <p>1K</p>
            </span>
          </div>
          <div className="flex flex-col sm:items-end sm:justify-end w-full gap-2">
            <h3 className="text-black font-semibold text-xl">Contact</h3>
            <div className="flex items-center gap-2">
              <Link
                href="mailto:info@sovefi.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src="/msgProfile.png"
                  alt="WhatsApp"
                  width={30}
                  height={30}
                  className="w-10 h-10"
                />
              </Link>
              <Link
                href="https://www.twitter.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src="/twProfile.png"
                  alt="Twitter"
                  width={30}
                  height={30}
                  className="w-10 h-10"
                />
              </Link>
              <Link
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src="/fbProfile.png"
                  alt="Facebook"
                  width={30}
                  height={30}
                  className="w-10 h-10"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
