import Image from "next/image";
import React from "react";
import ReviewCard from "../ui/reviewcard";

const ReviewSection = () => {
  const reviewData = [
    {
      id: 1,
      name: "Dallas, TX",
      image: "/reviewImg1.png",
      rating: "5.00",
      review:
        "I applied with Sovefi for a boat loan from my phone and was approved and had the funds in my account the next day! The rate was great and the loan I am really enjoying. Thanks Sovefi!",
    },
    {
      id: 2,
      name: "Fresno, CA",
      image: "/reviewImg2.png",
      rating: "5.00",
      review:
        "I have now used Sovefi for the financing on two items. I can't believe how quick and easy the experience was. The rate was amazing and completion of all the documents easy.",
    },
    {
      id: 3,
      name: "Atlantic City, NJ",
      image: "/reviewImg3.png",
      rating: "5.00",
      review:
        "It's nice to have a loan company that will reward and trust you for having good credit. The loan process was very simple and straightforward. There are no prepayment penalties. Will keep them again on my next project!",
    },
  ];

  return (
    <section className="w-full pt-8 md:pt-10">
      {/* Header Section */}
      <div className="flex flex-col items-center justify-center w-full gap-2 mb-8 md:mb-10">
        <h1 className="text-black text-center font-semibold text-2xl md:text-3xl lg:text-4xl">
          Our <span className="text-text-darkblue">Customers Love Us</span>
        </h1>
        <p className="text-lg md:text-xl text-center text-black">
          Find Out Why
        </p>
      </div>

      {/* Review Section with Background */}
      <div className="relative w-full">
        {/* Background Image */}
        <div className="absolute inset-0  w-full h-[390px]">
          <Image
            src="/reviewBg.png"
            alt="Hero Background"
            className="z-0 w-full h-[390px] object-cover"
            width={500}
            height={500}
          />
          <div className="w-full absolute inset-0 bg-[#051B3C] bg-opacity-70"></div>
        </div>

        {/* Reviews Container */}
        <div className="relative flex items-center justify-center">
          <div className="container mx-auto px-5 py-6 md:py-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8 lg:gap-16">
              {reviewData.map((item) => (
                <div key={item.id}>
                  <ReviewCard
                    name={item.name}
                    image={item.image}
                    rating={item.rating}
                    review={item.review}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;
