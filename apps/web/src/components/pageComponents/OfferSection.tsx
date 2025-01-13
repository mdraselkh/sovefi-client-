import Image from "next/image";
import React from "react";
import OfferCard from "../ui/offercard";
import Link from "next/link";

const OfferSection = () => {
  const offerData = [
    {
      id: 1,
      title: "Get the low rate you deserve.",
      image: "/lowRate.png",
      description:
        "Whether your credit is good or excellent, get a low-interest, fixed-rate loan, at amounts from $5,000 to $100,000, for practically anything you want.",
    },
    {
      id: 2,
      title:
        "Get the loan can fund your loan as soon as the day you apply rate you deserve.",
      image: "/time.png",
      description:
        "You're in control of this loan process with Sovefi. You choose your funding date, and you can even have funds deposited into your account on the same day you apply.",
    },
    {
      id: 3,
      title: "No appraisal, or restrictions on age or mileage.",
      image: "/restriction.png",
      description:
        "At Sovefi, we're all about getting rid of hassles and red tape. We make it easy for you to get a great deal on the car you want.",
    },
    {
      id: 4,
      title: "Experience the refreshingly simple Sovefi loan.",
      image: "/experience.png",
      description:
        "Check your rate, then apply from your smartphone, tablet or computer and get a low rate on our virtually paperless loan, from $5,000 to $100,000.",
    },
  ];

  return (
    <div className="relative w-full my-5">
      <Image
        src="/offerBg.png"
        alt="Hero Background"
        className="z-0 w-full h-auto lg:h-[900px] object-cover"
        width={500}
        height={500}
      />
      <div className="absolute inset-0 bg-bg-ternary bg-opacity-40 z-5"></div>

      <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center z-10">
        <div className="container mx-auto  flex  items-center justify-between gap-8 px-8 xl:px-0">
          <div className="flex items-center gap-5">
            <div className="flex flex-col items-start gap-3">
              <h3 className="text-white w-[400px] font-semibold text-4xl">
                Fits your needs and Budget Plus
              </h3>
              <Image
                src="/budgetImg.png"
                alt="Hero Background"
                className="object-cover"
                width={400}
                height={400}
              />
            </div>
            <p className=" text-3xl text-white max-w-md font-normal">We offer competitive financing options to make your dream car a reality</p>
          </div>
          <div className="flex flex-col items-start justify-between gap-5">
            {offerData.map((item) => (
              <div key={item.id}>
                <OfferCard
                  title={item.title}
                  image={item.image}
                  description={item.description}
                />
              </div>
            ))}
            <div className="text-white"><Link href='#' className=" text-white underline hover:bg-bg-ternary hover:bg-opacity-50 px-1 w-8">Apply</Link> <span className="hover:underline">today and get up to $100 off your monthly payment!</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfferSection;
