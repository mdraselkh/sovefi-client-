"use client";
import BorrowingSection from "@/components/pageComponents/BorrowingSection";
import FeatureSection from "@/components/pageComponents/FeatureSection";
import HeroSection from "@/components/pageComponents/HeroSection";
import LendingSection from "@/components/pageComponents/LendingSection";
import LoanCalculator from "@/components/pageComponents/LoanCalculator";
import OfferSection from "@/components/pageComponents/OfferSection";
import QuestionSection from "@/components/pageComponents/QuestionSection";
import RefinanceSection from "@/components/pageComponents/RefinanceSection";
import ReviewSection from "@/components/pageComponents/ReviewSection";
import axiosInstance from "@/lib/axiosInstance";
import { useEffect } from "react";




export default function Home() {

  useEffect(() => {
    fetchLog();
    // fetchUserProfile();
  }, []);

  const fetchLog = async () => {
    axiosInstance
      .get(`/auth/log`)
      .then((response) => {
        console.log(response.data);
      })
      .catch((error) =>
        console.error("Error fetching total user count:", error)
      );
  };

  // const dispatch = useDispatch();
 

  return (
    <div>
      <HeroSection />
      <FeatureSection />
      <LoanCalculator />
      <LendingSection />
      <BorrowingSection />
      <RefinanceSection />
      <QuestionSection />
      <OfferSection />
      <ReviewSection />
    </div>
  );
}
