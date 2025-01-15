import BorrowingSection from "@/components/pageComponents/BorrowingSection";
import FeatureSection from "@/components/pageComponents/FeatureSection";
import HeroSection from "@/components/pageComponents/HeroSection";
import LendingSection from "@/components/pageComponents/LendingSection";
import LoanCalculator from "@/components/pageComponents/LoanCalculator";
import OfferSection from "@/components/pageComponents/OfferSection";
import QuestionSection from "@/components/pageComponents/QuestionSection";
import RefinanceSection from "@/components/pageComponents/RefinanceSection";
import ReviewSection from "@/components/pageComponents/ReviewSection";

export default function Home() {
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
