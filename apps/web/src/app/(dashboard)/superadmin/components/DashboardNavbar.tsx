import Image from "next/image";
import React from "react";

const DashboardNavbar = () => {
  return (
    <div className="flex py-2 px-4 items-center justify-between w-full ">
      <div className="w-40">
        <Image
          src="/sovefi_navlogo.png"
          alt="Sovefi Logo"
          width={140}
          height={40}
          className="object-contain w-full h-full"
          priority
        />
      </div>
      <div className="flex items-center justify-between gap-24 py-2">
        <div className="h-full w-[360px] flex items-center justify-between p-3 rounded-l-full rounded-r-full bg-[#74767B52]">
          <div className="flex items-start gap-4">
            <Image
              src="/search-menu.png"
              alt="search menu"
              width={24}
              height={24}
              className="object-contain"
            />
            <input
              id="search"
              type="text"
              placeholder="Search Here"
              className="bg-transparent border-none w-full focus:outline-none"
            />
          </div>
          <Image
            src="/search.png"
            alt="search "
            width={24}
            height={24}
            className="object-contain"
          />
        </div>
        <div className="flex items-center gap-8">
          <Image
            src="/box.png"
            alt="box"
            width={30}
            height={30}
            className="object-contain"
          />
          <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#74767B52]">
            <Image
              src="/notification.png"
              alt="notification"
              width={24}
              height={24}
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardNavbar;
