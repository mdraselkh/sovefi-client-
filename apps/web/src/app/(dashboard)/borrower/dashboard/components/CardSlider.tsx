'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import Image from 'next/image';


const cards = [
  { image: '/cardImg.png' },
  { image: '/cardImg.png' },
];

const CardSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextCard = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % cards.length);
  };

  const prevCard = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + cards.length) % cards.length);
  };

  return (
    <div className="w-full bg-white rounded-xl p-4">
        <div className='border-b py-3  flex items-center justify-between'>
      <h2 className="text-lg font-semibold ">My Cards</h2>
      <button  className="p-2 border rounded-l-full rounded-r-full bg-transparent border-blue-800 text-blue-700 flex items-center gap-2">
        <Plus size={10} /> New Card
      </button>

            
        </div>
      <div className="relative flex items-center justify-center mt-4">
        <button onClick={prevCard} className="absolute left-16 p-5">
          <ChevronLeft />
        </button>
        <div className="w-96 h-56 rounded-2xl overflow-hidden">
          <Image src={cards[currentIndex].image} alt="Card" width={384} height={224} className="w-full h-full object-cover" />
        </div>
        <button  onClick={nextCard} className="absolute right-16 p-5">
          <ChevronRight />
        </button>
      </div>
      <div className="flex justify-center gap-1 mt-2">
        {cards.map((_, index) => (
          <span
            key={index}
            className={`h-2 w-2 border-2 border-blue-500 rounded-full ${currentIndex === index ? 'bg-blue-500' : 'bg-gray-300'}`}
          ></span>
        ))}
      </div>
      
    </div>
  );
};

export default CardSlider;