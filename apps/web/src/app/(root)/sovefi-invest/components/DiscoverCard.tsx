import Image from "next/image";
import React from "react";

interface cardProps {
  image: string;
  title: string;
}

const DiscoverCard: React.FC<cardProps> = ({ image, title }) => {
  return (
    <div className="w-[270px] h-[360px] border border-gray-100 shadow-lg bg-white flex flex-col items-center justify-center gap-2 pt-3 px-4">
      <Image
        src={image}
        alt={title}
        width={200}
        height={200}
        className="object-cover w-[200px] h-[200px]"
      />
      <p className="text-lg text-black text-center">{title}</p>
    </div>
  );
};

export default DiscoverCard;
