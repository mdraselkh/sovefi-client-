import { Star } from "lucide-react";
import Image from "next/image";
import React from "react";
interface ReviewDataProps {
  name: string;
  image: string;
  rating: string;
  review: string;
}

const ReviewCard: React.FC<ReviewDataProps> = ({
  name,
  image,
  rating,
  review,
}) => {
  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating); 
    return Array.from({ length: fullStars }, (_, i) => (
      <Star key={i} className="fill-text-yellow text-text-yellow" />
    ));
  };

  return (
    <div className="lg:w-[400px] lg:h-[440px] bg-gray-100 flex flex-col items-center justify-start gap-3 px-12 py-8 shadow-lg">
      <div className="rounded-full border-2 border-blue-300 ">
        <Image
          src={image}
          alt="user images"
          width={500}
          height={500}
          className="object-cover w-[150px] h-[150px]"
        />
      </div>
      <p className="text-lg font-semibold">{name}</p>
      <div className="flex">{renderStars(parseFloat(rating))}</div>
      <p className="text-center text-sm">{review}</p>
    </div>
  );
};

export default ReviewCard;
