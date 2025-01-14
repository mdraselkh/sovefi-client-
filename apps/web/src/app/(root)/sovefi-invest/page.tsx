import LendingSection from "@/components/pageComponents/LendingSection";
import Image from "next/image";
import React from "react";
import DiscoverCard from "./components/DiscoverCard";

const page = () => {
  const cardData = [
    {
      id: 1,
      image: "/cardImg1.png",
      title:
        "Access over $1 trillion in outstanding car loan debt opportunities for banks and credit unions.",
    },
    {
      id: 2,
      image: "/cardImg5.png",
      title:
        "Become a financier of auto loans through our platform, just like any other bank.",
    },
    {
      id: 3,
      image: "/cardImg3.png",
      title:
        "Grow your portfolio with SoveFi marketplace's wide selection of investment opportunities.",
    },
    {
      id: 4,
      image: "/cardImg4.png",
      title: "Tailor investments to match your budget and risk tolerance.",
    },
    {
      id: 5,
      image: "/cardImg5.png",
      title: "Maximize your growth and returns with our expert guidance.",
    },
  ];

  return (
    <div className="mt-24">
      <LendingSection />
      <div className="flex flex-col sm:flex-row items-center justify-center gap-12">
        <div className="flex flex-col items-center justify-center gap-1">
          <Image
            src="/call.png"
            alt="call"
            width={60}
            height={60}
            className="object-cover"
          />
          <p className="text-2xl text-text-graylight">Call us at</p>
          <p className="text-2xl text-text-gray">214-304-2970</p>
        </div>
        <div className="flex flex-col items-center justify-center gap-1">
          <Image
            src="/address.png"
            alt="address"
            width={60}
            height={60}
            className="object-cover"
          />
          <p className="text-2xl text-text-graylight">Find a location</p>
          <p className="text-2xl text-text-gray">Midland, Texas, USA</p>
        </div>
      </div>
      <div className="mt-10 px-5 lg:px-0">
        <div className="flex flex-col items-center  w-full gap-3 ">
          <h1 className="text-black font-bold text-3xl sm:text-4xl lg:text-5xl text-center ">
            Join Our Lending Community
          </h1>
          <p className="text-base sm:text-lg lg:text-2xl tracking-wider  text-gray-600 text-center ">
            Discover the power of automotive lending and grow your investment
            portfolio with SoveFi.
          </p>
        </div>
      </div>
      <div className="container mx-auto mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 md:gap-10 place-items-center">
        {cardData.map((item) => (
          <div key={item.id}>
            <DiscoverCard image={item.image} title={item.title} />
          </div>
        ))}
      </div>
      <div className="mt-12 px-5 lg:px-0">
        <h1 className="uppercase text-3xl sm:text-4xl md:text-5xl lg:text-6xl flex items-center justify-center py-3 bg-bg-secondary container mx-auto text-white font-bold tracking-wider max-w-3xl">
          Become a Lender
        </h1>
      </div>
    </div>
  );
};

export default page;
