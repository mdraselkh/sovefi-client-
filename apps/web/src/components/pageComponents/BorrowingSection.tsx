import React from "react";
import BorrowingCard from "../ui/borrowingcard";

const BorrowingSection = () => {
  const borrowingData = [
    {
      id: 1,
      title: "Buy from a Dealer",
      image: "/borrowImg1.png",
      description:
        "With deals in hand, you can for your next vehicle from an eligble dealer.",
      buttonText: "Learn More About Finding Dealer",
    },
    {
      id: 2,
      title: "Buy Out a Lease",
      image: "/borrowImg2.png",
      description:
        "With a vehicle lease figured into your buget, explore your options.",
      buttonText: "Learn More About Lease Options",
    },
    {
      id: 3,
      title: "Buy from a Private Party",
      image: "/borrowImg2.png",
      description:
        "When it comes time to purchase from a private party, we can help.",
      buttonText: "Learn More About Private Party Purchase",
    },
  ];

  return (
    <div className="relative z-30 container mx-auto py-10 px-4 sm:px-6 lg:px-8">
    <div className="flex flex-col items-center md:items-start w-full gap-5 text-left">
      <h1 className="text-black font-bold text-3xl sm:text-4xl lg:text-5xl text-center md:text-left">
        Join Our Borrowing Community
      </h1>
      <p className="text-base sm:text-lg lg:text-xl tracking-wider max-w-3xl text-gray-600 text-center md:text-left">
        Shop new or used cars, with the right lending solution for you. Apply today for a loan online or at a branch.
      </p>
    </div>
    <div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-10 lg:gap-12 place-items-center md:place-items-start">
      {borrowingData.map((item) => (
        <BorrowingCard
          key={item.id}
          title={item.title}
          image={item.image}
          description={item.description}
          buttonText={item.buttonText}
        />
      ))}
    </div>
  </div>
  );
};

export default BorrowingSection;
