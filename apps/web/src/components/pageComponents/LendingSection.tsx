import React from "react";
import LendingCard from "../ui/lendingcard";

const LendingSection = () => {
  const lendingData = [
    {
      id: 1,
      planName: "Basic Plan",
      planType: "Conservative Plan",
      image: "/lendingImg1.png",
      bgImg: "/ellipseImg1.png",
      description:
        "Select the perfect plan for your needs and start growing with us today.",
      price: "20K",
    },
    {
      id: 2,
      planName: "Silver Plan",
      planType: "Moderate Plan",
      image: "/lendingImg2.png",
      bgImg: "/ellipseImg2.png",
      description:
        "An investment opportunity that rewards you long term without going too extreme.",
      price: "41K",
    },
    {
      id: 3,
      planName: "Gold Plan",
      planType: "Balanced Plan",
      image: "/lendingImg3.png",
      bgImg: "/ellipseImg3.png",
      description:
        "Balance your risk and return with our carefully crafted gold plan.",
      price: "81K",
    },
    {
      id: 4,
      planName: "Diamond Plan",
      planType: "Growth Plan",
      image: "/lendingImg4.png",
      bgImg: "/ellipseImg4.png",
      description:
        "Invest now for tremendous growth and profitability in the future.",
      price: "204K",
    },
    {
      id: 5,
      planName: "Platinum Plan",
      planType: "Aggressive Plan",
      image: "/lendingImg5.png",
      bgImg: "/ellipseImg5.png",
      description:
        "Maximize your growth and returns with our most ambitious plan.",
      price: "409K",
    },
  ];

  return (
    <div className="container mx-auto py-14 px-5 lg:px-0">
      <div className="flex flex-col items-center justify-center w-full gap-3">
        <h1 className="text-white text-center font-bold text-3xl md:text-5xl px-8 py-2 bg-bg-secondary">
          Join Our Lending Community
        </h1>
        <h1 className="text-black text-center font-semibold text-3xl md:text-5xl">
          Become a Lender
        </h1>
        <p className="text-xl md:text-2xl tracking-wider text-center text-text-gray">
          {" "}
          Select the perfect plan for your needs and start growing with us today.
        </p>
      </div>
      <div className="pt-8 w-full ">
        <div
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 place-content-center place-items-center justify-items-center 
          gap-10 sm:gap-5 md:gap-10 2xl:gap-32 w-full"
        >
          {lendingData.map((item) => (
            <div key={item.id}>
              <LendingCard
                planName={item.planName}
                planType={item.planType}
                image={item.image}
                bgImg={item.bgImg}
                price={item.price}
                description={item.description}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LendingSection;
