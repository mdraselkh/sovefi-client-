import Image from "next/image";
import React from "react";
import { Button } from "./button";

interface HelpDataProps{
  image: string;
  name: string;
  description: string;
  buttonText:string;
}

const HelpCard:React.FC<HelpDataProps> = ({ name, image, description, buttonText }) => {
  return (
    <div className="border border-gray-100 w-[270px] h-[310px] shadow-md px-3 py-6 flex flex-col items-center justify-center">
      <Image src={image} alt="Help Images" width={40} height={40} />
      <h2 className="mt-3 text-lg font-semibold">{name}</h2>
      <p className="mt-1 text-sm text-[#3F3F46] text-center">{description}</p>
      <Button variant='primary' size='primary_lg' className="mt-5">
        {buttonText}
      </Button>
    </div>
  );
};

export default HelpCard;
