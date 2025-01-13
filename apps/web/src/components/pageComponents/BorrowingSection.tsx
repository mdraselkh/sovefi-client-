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
    <div className="container mx-auto py-10">
      <div className="flex flex-col items-start w-full gap-3">
        <h1 className="text-black text-center font-bold text-5xl ">
          Join Our Borrowing Community
        </h1>
        <p className="text-base tracking-wider text-left max-w-3xl text-text-gray">
          {" "}
          Shop new or used cars, with the right lending solution for you, Apply
          today for an loan online, or at a branch.
        </p>
      </div>
      <div className="w-full flex items-center justify-center absolute z-30  left-0 right-0">
        <div className="flex items-center justify-between gap-28  mt-5">
          {borrowingData.map((item) => (
            <div key={item.id}>
              <BorrowingCard
                title={item.title}
                image={item.image}
                description={item.description}
                buttonText={item.buttonText}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BorrowingSection;
