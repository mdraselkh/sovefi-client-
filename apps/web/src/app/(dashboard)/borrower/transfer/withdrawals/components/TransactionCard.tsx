import { DollarSign } from "lucide-react";
import Image from "next/image";
import React from "react";

interface TransactionProps {
  type: string;
  title: string;
  amount: number;
  date: string;
  image: string;
}

const TransactionCard: React.FC<TransactionProps> = ({
  title,
  type,
  date,
  amount,
  image
}) => {
  return (

    <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-5">
            <Image src={image} alt="icon" width={60} height={60} />
            <div className="flex flex-col items-start gap-2">
              <p className="text-xl font-semibold">{title}</p>
              <p className="text-sm text-text-graylight">{date}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <p
              className={`text-2xl font-semibold ${type === "Withdrawals" ? "text-red-500" : "text-green-500"}`}
            >
              {amount}
            </p>
            <span className="w-6 h-6 flex items-center justify-center rounded-full bg-text-graylight">
              {" "}
              <DollarSign size={16}/>
            </span>
          </div>
        </div>
    
  );
};

export default TransactionCard;


