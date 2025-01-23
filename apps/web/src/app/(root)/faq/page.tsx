import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Phone } from "lucide-react";
import Link from "next/link";

const FAQPage = () => {
  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl md:pt-28 md:pb-24 mt-24 md:mt-28">
      <div className="grid gap-8 md:grid-cols-[1fr,300px]">
        <div className="space-y-8">
          <div>
            <h1 className="text-2xl font-bold mb-2">Auto Loan FAQs</h1>
            <p className="text-muted-foreground">
              Find answers to commonly asked questions about auto loans
            </p>
          </div>

          <Accordion type="multiple" className="space-y-4">
            <AccordionItem
              value="getting-started"
              className="border rounded-lg px-4"
            >
              <AccordionTrigger className="text-lg font-semibold">
                Getting started
              </AccordionTrigger>
              <AccordionContent className="pt-4 pb-2">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium">
                      How do I apply for a Sovefi auto loan?
                    </h3>
                    <p className="text-muted-foreground mt-1">
                      Visit our auto loan application page to begin your
                      application process.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium">
                      How do I enroll in online banking?
                    </h3>
                    <p className="text-muted-foreground mt-1">
                      You can enroll in online banking through our secure
                      website.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium">
                      Where do I find my account number?
                    </h3>
                    <p className="text-muted-foreground mt-1">
                      Your account number can be found on your monthly
                      statement.
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="understanding"
              className="border rounded-lg px-4"
            >
              <AccordionTrigger className="text-lg font-semibold">
                Understanding your auto loan
              </AccordionTrigger>
              <AccordionContent className="pt-4 pb-2">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium">
                      What is a simple interest loan?
                    </h3>
                    <p className="text-muted-foreground mt-1">
                      A simple interest loan calculates interest based on your
                      daily principal balance.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium">
                      How much of my monthly payment is interest?
                    </h3>
                    <p className="text-muted-foreground mt-1">
                      The amount of interest in each payment varies based on
                      your principal balance.
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="payments" className="border rounded-lg px-4">
              <AccordionTrigger className="text-lg font-semibold">
                Payments
              </AccordionTrigger>
              <AccordionContent className="pt-4 pb-2">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium">How do I make a payment?</h3>
                    <p className="text-muted-foreground mt-1">
                      You can make payments online, by phone, or by mail.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium">
                      How do I set up automatic loan payments?
                    </h3>
                    <p className="text-muted-foreground mt-1">
                      you can set up automatic payments through our
                      secure online portal
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        <div className="space-y-6">
          <div className="border rounded-md shadow-md p-6 bg-white">
            <h2 className="text-lg font-semibold mb-4">
              Still have questions?
            </h2>
            <div className="space-y-5">
              <div>
                <h3 className="font-medium flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Auto Loan Customer Service
                </h3>
                <p className="mt-2 text-xl font-semibold">214-385-2970</p>
                <div className="text-sm text-gray-500 mt-2">
                  <p>Mon - Fri: 9 am - 5 pm</p>
                  {/* <p>Fri: 7 am - 8 pm</p> */}
                  <p>Sat: 9 am - 2 pm</p>
                  

                  <p className="mt-3">Central Time</p>
                </div>
              </div>
              <Link
                href="/contact"
                className="w-full block text-center py-2 text-white rounded-md bg-[#2563EB]"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
