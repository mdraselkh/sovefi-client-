import BorrowingSection from "@/components/pageComponents/BorrowingSection";
import FeatureSection from "@/components/pageComponents/FeatureSection";
import HeroSection from "@/components/pageComponents/HeroSection";
import LendingSection from "@/components/pageComponents/LendingSection";
import LoanCalculator from "@/components/pageComponents/LoanCalculator";
import OfferSection from "@/components/pageComponents/OfferSection";
import QuestionSection from "@/components/pageComponents/QuestionSection";
import RefinanceSection from "@/components/pageComponents/RefinanceSection";
import ReviewSection from "@/components/pageComponents/ReviewSection";
import BorrowingCard from "@/components/ui/borrowingcard";
import { Button } from "@/components/ui/button";
import CircleFeature from "@/components/ui/circlefeature";
import HelpCard from "@/components/ui/helpcard";
import { Input } from "@/components/ui/input";
import LendingCard from "@/components/ui/lendingcard";
import OfferCard from "@/components/ui/offercard";
import ReviewCard from "@/components/ui/reviewcard";

export default function Home() {
  const feature = [
    {
      id: 1,
      name: "Buy a Car",
      image: "/car.png",
    },
    {
      id: 2,
      name: "Refinance Your Car",
      image: "/refinance.png",
    },
    {
      id: 3,
      name: "Have Question?",
      image: "/question.png",
    },
  ];

  const helpData = [
    {
      id: 1,
      name: "Customer Service Center",
      image: "/qa.png",
      description: "Find information or manage your Sovefi auto loan Account",
      buttonText: "Customer Service Center",
    },
    {
      id: 2,
      name: "Visit Us",
      image: "/location.png",
      description: "Find a Sovefi location near you and stop by to see us",
      buttonText: "Find a Branch",
    },
    {
      id: 3,
      name: "Let's Meet",
      image: "/meet.png",
      description: "Set up discussion with a Sovefi Auto Loan Speciallst",
      buttonText: "Customer Service Center",
    },
  ];

  const offerData = [
    {
      id: 1,
      title: "Get the low rate you deserve.",
      image: "/lowRate.png",
      description:
        "Whether your credit is good or excellent, get a low-interest, fixed-rate loan, at amounts from $5,000 to $100,000, for practically anything you want.",
    },
    {
      id: 2,
      title:
        "Get the loan can fund your loan as soon as the day you apply rate you deserve.",
      image: "/time.png",
      description:
        "You're in control of this loan process with Sovefi. You choose your funding date, and you can even have funds deposited into your account on the same day you apply.",
    },
    {
      id: 3,
      title: "No appraisal, or restrictions on age or mileage.",
      image: "/restriction.png",
      description:
        "At Sovefi, we're all about getting rid of hassles and red tape. We make it easy for you to get a great deal on the car you want.",
    },
    {
      id: 4,
      title: "Experience the refreshingly simple Sovefi loan.",
      image: "/experience.png",
      description:
        "Check your rate, then apply from your smartphone, tablet or computer and get a low rate on our virtually paperless loan, from $5,000 to $100,000.",
    },
  ];

  const reviewData = [
    {
      id: 1,
      name: "Dallas, TX",
      image: "/reviewImg1.png",
      rating: "5.00",
      review:
        "I applied with Sovefi for a boat loan from my phone and was approved and had the funds in my account the next day! The rate was great and the loan I am really enjoying. Thanks Sovefi!",
    },
    {
      id: 2,
      name: "Fresno, CA",
      image: "/reviewImg2.png",
      rating: "5.00",
      review:
        "I have now used Sovefi for the financing on two items. I can't believe how quick and easy the experience was. The rate was amazing and completion of all the documents easy.",
    },
    {
      id: 3,
      name: "Atlantic City, NJ",
      image: "/reviewImg3.png",
      rating: "5.00",
      review:
        "It's nice to have a loan company that will reward and trust you for having good credit. The loan process was very simple and straightforward. There are no prepayment penalties. Will keep them again on my next project!",
    },
  ];

  const borrowingData = [
    {
      id: 1,
      title: "Buy from a Dealer",
      image: "/borrowImg1.png",
      description:
        "With deals in hand, you can for your next vehicle from an eligble dealer.",
      buttonText: "Learn More About Finding Dealer",
    },
    {
      id: 2,
      title: "Buy Out a Lease",
      image: "/borrowImg2.png",
      description:
        "With a vehicle lease figured into your buget, explore your options.",
      buttonText: "Learn More About Lease Options",
    },
    {
      id: 3,
      title: "Buy from a Private Party",
      image: "/borrowImg2.png",
      description:
        "When it comes time to purchase from a private party, we can help.",
      buttonText: "Learn More About Private Party Purchase",
    },
  ];

  const lendingData = [
    {
      id: 1,
      planName: "Basic Plan",
      planType: "Conservative Plan",
      image: "/lendingImg1.png",
      description:
        "Select the perfect plan for your needs and start growing with us today.",
      price: "20K",
    },
    {
      id: 2,
      planName: "Silver Plan",
      planType: "Moderate Plan",
      image: "/lendingImg2.png",
      description:
        "Select the perfect plan for your needs and start growing with us today.",
      price: "20K",
    },
    {
      id: 3,
      planName: "Gold Plan",
      planType: "Balanced Plan",
      image: "/lendingImg3.png",
      description:
        "Select the perfect plan for your needs and start growing with us today.",
      price: "20K",
    },
  ];

  return (
    <div>
      <HeroSection />
      <FeatureSection />
      <LoanCalculator />
      <LendingSection/>
      <BorrowingSection/>
      <RefinanceSection/>
      <QuestionSection/>
      <OfferSection/>
      <ReviewSection/>

      {/* <div className="flex items-center justify-between gap-8">
        {feature.map((item) => (
          <div key={item.id}>
            <CircleFeature name={item.name} image={item.image} />
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between gap-5">
        {helpData.map((item) => (
          <div key={item.id}>
            <HelpCard
              name={item.name}
              image={item.image}
              description={item.description}
              buttonText={item.buttonText}
            />
          </div>
        ))}
      </div>
      <div className="flex flex-col items-start justify-between gap-5">
        {offerData.map((item) => (
          <div key={item.id}>
            <OfferCard
              title={item.title}
              image={item.image}
              description={item.description}
            />
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between gap-5">
        {reviewData.map((item) => (
          <div key={item.id}>
            <ReviewCard
              name={item.name}
              image={item.image}
              rating={item.rating}
              review={item.review}
            />
          </div>
        ))}
      </div>
      <div className="w-1/4">
      <Input type="text" placeholder="Enter your name" />
      </div>
      <div className="flex items-center justify-between gap-5">
        {borrowingData.map((item) => (
          <div key={item.id}>
            <BorrowingCard
              title={item.title}
              image={item.image}
              description={item.description}
              buttonText={item.buttonText}
            />
          </div>
        ))}
      </div>
      <Button variant='primary' size='primary_sm'>Select Plan</Button>
      <Button variant='primary' size='primary_md'>APPLY NOW</Button>
      <Button variant='primary' size='primary_lg'>Customer Service Center</Button>
      <Button variant='secondary' size='secondary_lg'>join our landing community</Button>

      <div className="flex items-center justify-between gap-10">
        {lendingData.map((item) => (
          <div key={item.id}>
            <LendingCard
               planName={item.planName}
               planType={item.planType}
               image={item.image}
               price={item.price}
               description={item.description}
            />
          </div>
        ))}
      </div> */}
    </div>
  );
}
