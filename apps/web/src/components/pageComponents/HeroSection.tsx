"use client";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import { Button } from "../ui/button";
import Link from "next/link";

const slides = [
  {
    id: 1,
    image: "/heroImg1.png",
    heading: "Our Lenders Are Making High Yields On Their Investments",
    desc: "",
    buttonText: "Join Our Lending Community",
    path: "/lending-community",
  },
  {
    id: 2,
    image: "/heroImg2.png",
    heading: "Apply for Loan",
    desc: "Apply today and get up to $100 off on your monthly payment! Explore borrowing options for new or used cars. Try our helpful tools and calculators. Empowering your dreams with easy loans.",
    buttonText: "APPLY NOW",
    path: "/auto-loan#upper-form",
  },
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[800px] md:h-[900px]">
      {/* Slides */}

      {slides.map((slide, index) => {
        return (
          <div
            key={slide.id}
            className={`absolute top-0 left-0 w-full h-full  transition-opacity duration-1000 overflow-hidden ${
              index === currentSlide ? "opacity-100 z-30" : "opacity-0 z-10"
            }`}
          >
            <Image
              src={slide.image}
              alt={`Slide ${slide.id}`}
              className="w-full object-cover h-full z-0"
              width={500}
              height={500}
            />

            {/* Hero Section Content */}
            <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center z-30">
              <div className="container mx-auto max-w-7xl flex flex-col items-start justify-center gap-5 px-8 xl:px-0">
                <h3 className="text-white font-semibold text-4xl md:text-6xl max-w-2xl leading-[1.5]">
                  {slide.heading}
                </h3>
                <p className="text-white text-base md:text-lg max-w-xl">
                  {slide.desc}
                </p>
                <Link href={slide.path}>
                  <Button
                    variant="secondary"
                    size="ternary_lg"
                    className={`mt-5 text-2xl ${slide.buttonText === "APPLY NOW" ? "w-[220px]" : "w-[360px]"} `}
                  >
                    {slide.buttonText}
                  </Button>
                </Link>
              </div>
            </div>
            {/* Bottom Gradient Layer */}
            <div className="absolute bottom-0 left-0 w-full h-[700px] bg-gradient-to-t from-[#292929]/95 to-[#292929]/1 pointer-events-none z-5"></div>
          </div>
        );
      })}
    </div>
  );
};

export default HeroSection;
