import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import Image from "next/image";

const AboutPage = () => {
  return (
    <div className="w-full mt-24">
      <div className="grid grid-cols-1 md:grid-cols-2 h-[60vh]">
        <div className="bg-[#2563EB] p-8 md:p-16 flex flex-col justify-center items-center">
          <h1 className="text-white text-4xl md:text-5xl font-bold mb-4">
            About <span className="font-normal">Us</span>
          </h1>
          <p className="text-white text-lg">
            What sets <span className="font-medium">Sovefi</span> apart
          </p>
        </div>
        <div className="relative h-[300px] md:h-full">
          <Image
            src="/about.jpg"
            alt="Office environment"
            fill
            className="object-cover"
          />
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <h1 className="text-4xl font-bold mb-6 text-[#2563EB]">About Sovefi</h1>

        <p className="mb-8 text-lg">
          At Sovefi, we&apos;re revolutionizing the auto finance industry by
          bridging the gap between individual investors and borrowers. Our
          innovative approach is transforming lives and redefining the
          boundaries of accessibility in auto financing.
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-[#2563EB]">
            Our Mission
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              To democratize auto financing by connecting individual investors
              with borrowers
            </li>
            <li>
              To provide competitive rates that benefit both investors and
              borrowers
            </li>
            <li>To leverage technology to streamline the auto loan process</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-[#2563EB]">
            For Investors
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Become an individual auto loan financier</li>
            <li>Receive monthly payments on your investment</li>
            <li>
              Capitalize on the power of compound interest by reinvesting your
              returns
            </li>
            <li>
              Diversify your portfolio with a unique investment opportunity
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-[#2563EB]">
            For Borrowers
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Access competitive interest rates</li>
            <li>Benefit from our customer-centric approach</li>
            <li>Experience a streamlined and transparent borrowing process</li>
            <li>
              Gain access to auto financing options that traditional lenders may
              not offer
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-[#2563EB]">
            Our Commitment
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Innovation:</strong> Continuously improving our platform
              to meet evolving market needs
            </li>
            <li>
              <strong>Transparency:</strong> Providing clear, honest information
              to both investors and borrowers
            </li>
            <li>
              <strong>Accessibility:</strong> Making auto financing available to
              a broader range of individuals
            </li>
            <li>
              <strong>Value:</strong> Maximizing benefits for both investors and
              borrowers
            </li>
          </ul>
        </section>

        <p className="mt-8 text-lg font-semibold">
          Join us at Sovefi as we reshape the landscape of auto financing,
          creating opportunities and driving positive change in the industry.
        </p>
      </div>

      {/* Accordion Section */}
      <div className="max-w-7xl mx-auto p-8 my-3">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-2">
            <Accordion type="single" collapsible>
              <AccordionItem value="meet-Sovefi">
                <AccordionTrigger className="hover:no-underline">
                  Meet Sovefi
                </AccordionTrigger>
                <AccordionContent>
                  Sovefi offers various loan options, including personal loans,
                  business loans, student loans, and home loans. We work with a
                  network of lenders to provide options tailored to your needs.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="press-inquiries">
                <AccordionTrigger className="hover:no-underline">
                  Press Inquiries
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col items-start gap-2">
                    <p>
                      Are you a journalist or media representative interested in
                      learning more about Sovefi? We&apos;re happy to collaborate and
                      provide the information you need!{" "}
                    </p>
                    <p> 📧 Email Us: press@sovefi.com </p>
                    <p>📞 Call Us: 214-385-2970</p>
                    <p>
                      {" "}
                      Whether you&apos;re covering our innovative loan services,
                      industry insights, or success stories, our team is here to
                      help with:{" "}
                    </p>
                    <ul className="flex flex-col items-start gap-3 list-disc ml-4">
                      <li>Press releases</li>
                      <li>Media kits </li>
                      <li>Expert interviews</li>
                      <li>Customer success stories </li>
                    </ul>
                    <p>
                      Let’s share how Sovefi is transforming the lending
                      experience!
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="Sovefi-loans">
                <AccordionTrigger className="hover:no-underline">
                  Sovefi Loans
                </AccordionTrigger>
                <AccordionContent>
                  At Sovefi, we believe in providing personalized financial
                  solutions to help you achieve your goals. Whether you’re
                  looking to start a business, pursue education, or buy your
                  dream home, we offer a variety of loan options to suit your
                  needs.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* Right Column */}
          <div className="space-y-2">
            <Accordion type="single" collapsible>
              <AccordionItem value="customers-say">
                <AccordionTrigger className="hover:no-underline">
                  What Our Customers Say
                </AccordionTrigger>
                <AccordionContent>
                  Sovefi made getting a loan so easy! I was able to fund my
                  dream business within days. The process was simple, and the
                  team was incredibly supportive.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="rate-beat">
                <AccordionTrigger className="hover:no-underline">
                  Rate Beat Program
                </AccordionTrigger>
                <AccordionContent>
                  At Sovefi, we’re committed to providing you with the most
                  competitive rates on loans. With our Rate Beat Program, we
                  guarantee that we will beat any comparable offer from another
                  lender!
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="loan-experience">
                <AccordionTrigger className="hover:no-underline">
                  Loan Experience Guarantee
                </AccordionTrigger>
                <AccordionContent>
                  Our guarantee ensures that if at any point you feel
                  dissatisfied with your loan process, from application to
                  disbursement, we’ll work with you to resolve the issue
                  promptly and to your satisfaction. If we fail to meet your
                  expectations, we’ll offer you a solution that works for you.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
