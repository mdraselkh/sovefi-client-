import Image from "next/image";
import React from "react";
import HelpCard from "../ui/helpcard";

const QuestionSection = () => {

    const helpData = [
        {
          id: 1,
          name: "Customer Service Center",
          image: "/qa.png",
          description: "Find information or manage your Sovefi auto loan Account",
          buttonText: "Customer Service Center",
        },
        {
          id: 2,
          name: "Visit Us",
          image: "/location.png",
          description: "Find a Sovefi location near you and stop by to see us",
          buttonText: "Find a Branch",
        },
        {
          id: 3,
          name: "Let's Meet",
          image: "/meet.png",
          description: "Set up discussion with a Sovefi Auto Loan Speciallst",
          buttonText: "Customer Service Center",
        },
      ];

  return (
    <div className="container mx-auto  py-10 flex items-end gap-14">
      <div className=" relative">
        <Image
          src="/questionBg.png"
          alt="question image"
          width={500}
          height={500}
          className="object-cover z-10 relative"
        />
        <div className="absolute z-20 mt-28 top-0 -right-1/3 bg-bg-secondary px-8 py-6 flex flex-col items-center justify-center gap-1">
          <h2 className="text-4xl text-white font-semibold">Have Question?</h2>
          <p className="text-white">We're here to help</p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-24 ">
        {helpData.map((item) => (
          <div key={item.id}>
            <HelpCard
              name={item.name}
              image={item.image}
              description={item.description}
              buttonText={item.buttonText}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuestionSection;
