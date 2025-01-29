import Image from "next/image";
import React from "react";

interface CardProps {
  title: string;
  value: number;
  icon: string;
  direction: string;
  point: string;
}

const DashboardTotalCard: React.FC<CardProps> = ({
  title,
  value,
  icon,
  direction,
  point,
}) => {
  return (
    <div className="border bg-white shadow-md w-[303px] h-[165px] flex items-center justify-between px-5 py-6 rounded">
      <div className="h-full flex flex-col items-center justify-between">
        <Image src={icon} alt={title} width={40} height={40} />
        <div className="flex flex-col items-start gap-1">
          <h3 className="text-lg text-black font-semibold">{value === 45.2 ? `$45.2K` : value}</h3>
          <p className="text-black">{title}</p>
        </div>
      </div>
      <div className="flex flex-col items-end justify-end gap-1 h-full">
        <Image src={direction} alt={title} width={30} height={30} />
        <p className="text-black">{point}</p>
      </div>
    </div>
  );
};

export default DashboardTotalCard;
