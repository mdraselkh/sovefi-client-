import Image from "next/image";
import React from "react";

interface CircleFeatureProps{
  image: string;
  name: string;
}

const CircleFeature: React.FC<CircleFeatureProps> = ({ name, image }) => {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className={`rounded-full bg-[#305D9E] px-3 ${name==='Buy a Car' ? 'py-4' : 'py-3'}`}>
        <Image
          src={image}
          alt="Feture Image"
          width={50}
          height={50}
          className="object-cover"
        />
      </div>
      <p className="text-black text-center">{name}</p>
    </div>
  );
};

export default CircleFeature;
