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
    <div className="py-10">
      <div className="flex flex-col items-center justify-center w-full gap-1">
        <h1 className="text-black text-center font-semibold text-3xl">
          Our <span className="text-text-darkblue">Customers Love Us</span>
        </h1>

        <p className="text-xl  text-center text-black"> Find Out Why</p>
      </div>
      <div className="relative w-full mt-5">
        <Image
          src="/reviewBg.png"
          alt="Hero Background"
          className="z-0 w-full h-[390px] object-cover"
          width={500}
          height={500}
        />
        <div className="absolute inset-0 bg-[#051B3C] bg-opacity-70 z-5"></div>

        <div className="absolute top-16 left-0 w-full h-full flex items-center justify-center z-10">
          <div className="container mx-auto  flex  items-center justify-between gap-5 px-8 xl:px-0">
            <div className="flex items-center justify-between gap-40">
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
    </div>
  );
};

export default ReviewSection;
