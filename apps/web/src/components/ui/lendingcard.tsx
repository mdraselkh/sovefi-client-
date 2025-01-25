'use client'
import React from "react";
import { Button } from "./button";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface LendingDataProps {
  planName: string;
  planType: string;
  image: string;
  bgImg: string;
  price: string;
  description: string;
}

const LendingCard: React.FC<LendingDataProps> = ({
  planName,
  planType,
  image,
  bgImg,
  price,
  description,
}) => {


  const router = useRouter();

  const handleSelectPlan = () => {
    router.push(
      `/lending-community?planName=${encodeURIComponent(planName)}&price=${encodeURIComponent(price)}`
    );
  };

  return (
    <div className="w-auto h-[380px] sm:w-[300px] md:w-[350px] lg:w-[400px] md:h-[395px] rounded border border-gray-100 shadow-md pt-6 flex flex-col items-start gap-2 relative">
      <div className="flex flex-col items-start px-5 md:px-10 gap-1">
        <h3 className="text-lg font-semibold">{planName}</h3>
        <p className="text-text-gray text-sm">{planType}</p>
        <p className="text-sm">{description}</p>
        <div className="gap-2 flex text-2xl font-semibold text-text-darkblue">
          Starting at <span className="text-text-blue">${price}K</span>
        </div>
      </div>
      <div className="flex items-start justify-center pl-5 md:pl-10">
        {/* <Link
          href={{
            pathname: "/lending-community",
            query: {
              planName,
              planType,
              price,
              description,
            },
          }}
        > */}
          <Button variant="primary" size="primary_sm" className="mt-10" onClick={handleSelectPlan}>
            Select Plan
          </Button>
        {/* </Link> */}
        <Image
          src={bgImg}
          alt="image"
          width={250}
          height={200}
          className="absolute w-auto h-auto sm:w-[180px] sm:h-[190px] lg:w-[250px] lg:h-[265px] bottom-0 right-0 "
        />
      </div>
      <Image
        src={image}
        alt="image"
        width={250}
        height={200}
        className="absolute bottom-0 -right-1 lg:-right-10 w-auto h-auto sm:w-[200px] sm:h-[200px] lg:w-[270px] lg:h-[270px]"
      />
    </div>
  );
};

export default LendingCard;
