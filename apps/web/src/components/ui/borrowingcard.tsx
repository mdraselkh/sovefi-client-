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
    <div className="w-auto h-auto sm:w-[385px] sm:h-[395px] md:w-[350px] lg:w-[385px] lg:h-[395px] bg-gray-100 flex flex-col gap-10 items-start shadow-2xl border border-text-darkblue">
      <div className="w-full">
        <Image
          src={image}
          alt={title}
          width={390}
          height={400}
          className="object-cover w-full"
        />
      </div>
      <div className="px-6 pb-6 flex flex-col items-start gap-1 h-full border-b-[3px] border-text-darkblue">
        <h2 className="text-xl font-semibold">{title}</h2>
        <p className="text-sm text-[#818181] mr-4 max-w-[320px]">{description}</p>
        <button className="mt-4 text-[#0A65CC] text-start">{buttonText}</button>
      </div>
    </div>
  );
};

export default BorrowingCard;
