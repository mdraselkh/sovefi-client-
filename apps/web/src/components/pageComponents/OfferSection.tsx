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
    <section className="relative w-full my-5">
      {/* Background Image Container */}
      <div className="relative w-full h-[1400px] xl:h-[900px]">
        <Image
          src="/offerBg.png"
          alt="Offer Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-bg-ternary bg-opacity-40"></div>
      </div>

      {/* Content Container */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-8 2xl:gap-12">
            <div className="flex flex-col lg:flex-row items-center gap-5">
              <div className="flex flex-col items-start gap-3">
              <h3 className="text-white font-semibold text-2xl sm:text-3xl md:text-4xl max-w-[400px]">
                  Fits your needs and Budget Plus
                </h3>
                <div className="relative w-full max-w-[400px] h-[300px] sm:h-[350px] md:h-[400px]">
                  <Image
                    src="/budgetImg.png"
                    alt="Budget Image"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <p className="text-xl md:text-2xl lg:text-3xl text-white max-w-md font-normal">
                We offer competitive financing options to make your dream car a
                reality
              </p>
            </div>

            {/* Right Section */}
            <div className="flex flex-col items-start justify-between gap-5 w-full lg:w-auto">
              <div className="grid grid-cols-1 gap-5 w-full">
                {offerData.map((item) => (
                  <div key={item.id} className="w-full">
                    <OfferCard
                      title={item.title}
                      image={item.image}
                      description={item.description}
                    />
                  </div>
                ))}
              </div>

              {/* Apply Link Section */}
              <div className="text-white text-center sm:text-left text-sm sm:text-base md:text-lg">
                <Link
                  href="#"
                  className="text-white underline hover:bg-bg-ternary hover:bg-opacity-50 px-1"
                >
                  Apply
                </Link>{" "}
                <span className="hover:underline cursor-pointer">
                  today and get up to $100 off your monthly payment!
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfferSection;
