import { Label } from "@/components/ui/label";
import {PhoneCall } from "lucide-react";
import Image from "next/image";
import React from "react";
import ContactSection from "../sovefi-invest/components/ContactSection";

const page = () => {
  return (
    <div className="container mx-auto mt-20 pt-16 max-w-7xl">
      <div className="flex flex-col items-center justify-center gap-5">
        <h1 className="text-4xl text-[#3D83FF] font-bold">Contact Us</h1>
        <p className="text-[#707070] font-medium">
          Any question or remarks? Just write us a message!
        </p>
      </div>
      <div className="mt-6 md:h-[650px] bg-gray-100 rounded-lg border border-gray-50 p-3">
        <div className="flex px-5 md:px-0 h-full flex-col md:flex-row items-center gap-16">
          <div className="bg-[#3D83FF] relative md:w-[490px] rounded-lg flex flex-col items-start gap-16 h-full overflow-hidden">
            <div className="flex flex-col items-start gap-2 p-10">
              <h2 className="text-2xl text-white font-semibold">
                Contact Information
              </h2>
              <p className="text-[#FFFFFFAD]">
                Say something to start a live chat!
              </p>
            </div>
            <div>
              <div className="flex flex-col items-start justify-between gap-10 px-10">
                <div className="flex items-center gap-5">
                  <PhoneCall className="fill-white text-white" />
                  <p className="text-[#FFFFFFAD]">214-385-2970</p>
                </div>
                <div className="flex items-center gap-5">
                  <Image src="/mail.png" alt="img" width={24} height={24} />
                  <p className="text-[#FFFFFFAD]">demo@gmail.com</p>
                </div>
                <div className="flex items-start gap-5">
                  <Image src="/mappin.png" alt="img" width={24} height={24} />
                  <span className="flex flex-col items-start gap-1">
                    <p className="text-[#FFFFFFAD]">
                      132 Dartmouth Street Boston,
                    </p>
                    <p className="text-[#FFFFFFAD]">
                      Massachusetts 02156 United States
                    </p>
                  </span>
                </div>
              </div>
            </div>
            <div className="pl-10 py-10 flex items-end justify-between h-full">
              <div className="flex items-center gap-4">
                <Image src="/tw.png" alt="img" width={28} height={28} />
                <Image src="/inst.png" alt="img" width={28} height={28} />
              </div>
            </div>
            {/* Red circle positioned under the blue div */}
            <div className="w-52 h-52 rounded-full bg-[#F1F2F6B5] absolute z-10 -bottom-10 -right-10"></div>
            <div className="w-36 h-36 rounded-full bg-[#F1F2F65E] absolute z-20 bottom-20 right-16"></div>
          </div>
          <form className="px-2 w-full  md:w-[650px] flex flex-col items-center gap-10 justify-center">
            <div className="w-full flex flex-col md:flex-row items-center justify-between gap-10">
              <div className="flex w-full md:w-1/2 flex-col items-start gap-2">
                <Label htmlFor="fname" className="text-[#3D83FF]">
                  First Name
                </Label>
                <input
                  id="fname"
                  name="fname"
                  type="text"
                  className="w-full py-2 border-b border-[#3D83FF] bg-transparent focus:outline-none"
                  placeholder="Enter Your First Name"
                />
              </div>
              <div className="flex w-full md:w-1/2 flex-col items-start gap-2">
                <Label htmlFor="lname" className="text-[#3D83FF]">
                  Last Name
                </Label>
                <input
                  id="lname"
                  name="lname"
                  type="text"
                  className="w-full py-2 border-b border-[#3D83FF] bg-transparent focus:outline-none"
                  placeholder="Enter Your Last Name"
                />
              </div>
            </div>
            <div className="w-full flex flex-col md:flex-row items-center justify-between gap-10">
              <div className="flex w-full md:w-1/2 flex-col items-start gap-2">
                <Label htmlFor="email" className="text-[#3D83FF]">
                  Email
                </Label>
                <input
                  id="email"
                  name="email"
                  type="text"
                  className="w-full py-2 border-b border-[#3D83FF] bg-transparent focus:outline-none"
                  placeholder="Enter Your Email"
                />
              </div>
              <div className="flex w-full md:w-1/2 flex-col items-start gap-2">
                <Label htmlFor="phone" className="text-[#3D83FF]">
                  Phone Number
                </Label>
                <input
                  id="phone"
                  name="phone"
                  type="text"
                  className="w-full py-2 border-b border-[#3D83FF] bg-transparent focus:outline-none"
                  placeholder="Enter Your Phone Number"
                />
              </div>
            </div>
            <div className="w-full">
              <div className="flex w-full flex-col items-start gap-2">
                <Label htmlFor="msg" className="text-[#3D83FF]">
                  Message
                </Label>
                <textarea
                  id="msg"
                  name="msg"
                  className="w-full py-2 border-b border-[#3D83FF] bg-transparent focus:outline-none"
                  placeholder="Write your message"
                />
              </div>
            </div>
            <div className="flex items-end justify-end w-full mt-4">
              <button className="w-[220px] py-4 text-lg rounded-md bg-[#3D83FF] text-white">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
      <div className="mt-10">

      <ContactSection/>
      </div>

    </div>
  );
};

export default page;
