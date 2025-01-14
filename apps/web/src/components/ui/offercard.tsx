import Image from "next/image";
import React from "react";

interface OfferDataProps{
  image: string;
  title: string;
  description: string;
 
}

const OfferCard:React.FC<OfferDataProps> = ({ image, title, description }) => {
  return (
    <div className="bg-gray-100 sm:w-[515px] sm:h-[160px] lg:w-[450px] 2xl:w-[515px] p-5 flex items-start gap-2">
      <Image src={image} alt={title} width={70} height={70} className="w-[50px] h-[45px] object-cover" />
      <div className="flex flex-col items-start ">
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="text-sm text-[#5E6670]">{description}</p>
      </div>
    </div>
  );
};

export default OfferCard;
