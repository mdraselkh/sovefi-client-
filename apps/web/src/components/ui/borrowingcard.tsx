import Image from "next/image";
import React from "react";

interface BorrowingDataProps {
  title: string;
  image: string;
  description: string;
  buttonText: string;
}

const BorrowingCard: React.FC<BorrowingDataProps> = ({
  title,
  image,
  description,
  buttonText,
}) => {
  return (
    <div className="w-auto h-auto sm:w-[385px] sm:h-[395px] md:w-[350px] lg:w-[385px] lg:h-[395px] bg-gray-100 py-8 flex flex-col items-start gap-16 shadow-md">
      <div className="flex items-start justify-between w-full">
        <div className="w-[185px] h-[65px] bg-gradient-to-l from-[#DAE8FF] to-[#BED5FC]"></div>
        <Image
          src={image}
          alt={title}
          width={50}
          height={50}
          className="object-cover mr-16"
        />
      </div>
      <div className="px-6 py-10 flex flex-col items-start gap-1">
        <h2 className="text-xl font-semibold">{title}</h2>
        <p className="text-sm text-[#818181] mr-4 max-w-[320px]">{description}</p>
        <button className="mt-2 text-[#0A65CC] w-[230px] text-start">{buttonText}</button>
      </div>
    </div>
  );
};

export default BorrowingCard;
