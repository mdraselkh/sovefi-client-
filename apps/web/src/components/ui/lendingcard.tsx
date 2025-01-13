import React from "react";
import { Button } from "./button";
import Image from "next/image";

interface LendingDataProps {
  planName: string;
  planType: string;
  image: string;
  price: string;
  description: string;
}

const LendingCard: React.FC<LendingDataProps> = ({
  planName,
  planType,
  image,
  price,
  description,
}) => {
  return (
    <div className="w-[400px] h-[395px] rounded border border-gray-100 shadow-md pt-6 flex flex-col items-start gap-2 relative">
      <div className="flex flex-col items-start px-10 gap-1">
        <h3 className="text-lg font-semibold">{planName}</h3>
        <p className="text-text-gray text-sm">{planType}</p>
        <p className="text-sm">{description}</p>
        <div className="gap-2 flex text-2xl font-semibold text-text-darkblue">
          Starting at <span className="text-text-blue">${price}</span>
        </div>
      </div>
      <div className="flex items-start justify-center pl-10">
        <Button variant="primary" size="primary_sm" className="mt-10">
          Select Plan
        </Button>
        <Image src={image} alt="image" width={250} height={200} className="absolute bottom-0 -right-10"/>
      </div>
    </div>
  );
};

export default LendingCard;
