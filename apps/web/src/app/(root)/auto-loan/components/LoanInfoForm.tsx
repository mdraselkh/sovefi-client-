import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import React, { useState } from "react";
import { z } from "zod";

type TabName = "personal-info" | "loan-info";

interface LoanInfoFormProps {
  setActiveTab: (tab: TabName) => void;
}

const loanInfoSchema = z.object({
  applicationType: z.string().nonempty("Application type is required"),
  loanPurpose: z.string().nonempty("Loan purpose is required"),
  source: z.string().nonempty("Source is required"),
  paymentMethod: z.string().nonempty("Payment method is required"),
  specificDetails: z.string().optional(),
  loanAmount: z
    .string()
    .nonempty("Loan amount is required")
    .refine((value) => !isNaN(Number(value)), "Loan amount must be a number"),
  loanTerm: z
    .string()
    .nonempty("Loan term is required")
    .refine((value) => !isNaN(Number(value)), "Loan term must be a number"),
});

const LoanInfoForm: React.FC<LoanInfoFormProps> = ({ setActiveTab }) => {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    applicationType: "",
    loanPurpose: "",
    source: "",
    paymentMethod: "autopay",
    specificDetails: "",
    loanAmount: "",
    loanTerm: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleRadioChange = (value: string) => {
    setFormData((prevState) => ({
      ...prevState,
      paymentMethod: value,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const result = loanInfoSchema.safeParse(formData);

    if (!result.success) {
      const validationErrors: Record<string, string> = {};
      result.error.errors.forEach((error) => {
        if (error.path[0]) {
          validationErrors[error.path[0] as string] = error.message;
        }
      });
      setErrors(validationErrors);
      return;
    }

    console.log("Form submitted successfully:", formData);
    setActiveTab("loan-info");
  };

  return (
    <div className="flex flex-col items-center justify-center gap-10 w-full">
      <div className="w-full bg-bg-secondary flex flex-col items-start gap-4 rounded-xl px-5">
        <p className="text-lg font-semibold text-black bg-white p-2 rounded-b-xl">
          Basic Requirements
        </p>
        <p className=" text-lg text-white">
          <span className="font-semibold">Qualification Criteria: </span>
          Applicants must demonstrate a strong credit profile, including
          sufficient income and assets to support existing debt obligations and
          the requested loan amount. At Sovefi, we believe in a competitive
          market and maximizing customer value, thereby driving interest rates
          low.
        </p>
        <p className=" text-lg text-white mb-5">
          <span className="font-semibold">Approval Process: </span> Upon
          successful application approval, applicants are required to provide a
          valid Visa or MasterCard credit card for verification purposes. Please
          note that no charges will be applied to this card; it is solely for
          identity verification prior to the disbursement of loan proceeds.
        </p>
      </div>
      <div className="w-full">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row items-center w-full justify-between gap-5 md:gap-16"
        >
          <div className="flex flex-col w-full md:w-1/2 items-start gap-4">
            <div className="w-full flex flex-col items-start gap-1">
              <Label
                htmlFor="applicationType"
                className="text-xl font-semibold text-text-gray"
              >
                Application Type
              </Label>
              <Select
                name="applicationType"
                value={formData.applicationType}
                onValueChange={(value) =>
                  handleSelectChange("applicationType", value)
                }
              >
                <SelectTrigger className="w-full bg-blue-50 rounded-none py-6 text-base text-text-gray">
                  <SelectValue placeholder="Select application type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="individual">Individual</SelectItem>
                    <SelectItem value="joint">Joint</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              {errors.applicationType && (
                <p className="text-red-500 text-sm">{errors.applicationType}</p>
              )}
            </div>

            <div className="w-full flex flex-col items-start gap-1">
              <Label
                htmlFor="loanPurpose"
                className="text-xl font-semibold text-text-gray"
              >
                Primary Loan Purpose
              </Label>
              <Select
                name="loanPurpose"
                value={formData.loanPurpose}
                onValueChange={(value) =>
                  handleSelectChange("loanPurpose", value)
                }
              >
                <SelectTrigger className="w-full bg-blue-50 rounded-none py-6 text-base text-text-gray">
                  <SelectValue placeholder="Select loan purpose" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="auto-loan">
                      Auto Loan Refinance
                    </SelectItem>
                    <SelectItem value="home-improvement">
                      Home Improvement
                    </SelectItem>
                    <SelectItem value="debt-consolidation">
                      Debt Consolidation
                    </SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              {errors.loanPurpose && (
                <p className="text-red-500 text-sm">{errors.loanPurpose}</p>
              )}
            </div>

            <div className="w-full flex flex-col items-start gap-1">
              <Label
                htmlFor="source"
                className="text-xl font-semibold text-text-gray"
              >
                How did you hear about us?
              </Label>
              <Select
                name="source"
                value={formData.source}
                onValueChange={(value) => handleSelectChange("source", value)}
              >
                <SelectTrigger className="w-full bg-blue-50 rounded-none py-6 text-base text-text-gray">
                  <SelectValue placeholder="Select source" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="search-engine">Search Engine</SelectItem>
                    <SelectItem value="social-media">Social Media</SelectItem>
                    <SelectItem value="friend-family">Friend/Family</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              {errors.source && (
                <p className="text-red-500 text-sm">{errors.source}</p>
              )}
            </div>

            <div className="w-full flex flex-col items-start gap-1">
              <Label
                htmlFor="paymentMethod"
                className="text-xl font-semibold text-text-gray"
              >
                Payment Method
              </Label>
              <RadioGroup
                name="paymentMethod"
                value={formData.paymentMethod}
                onValueChange={handleRadioChange}
                className="py-3 bg-blue-50 w-full flex items-start px-8 gap-10 sm:gap-16"
              >
                <div className="flex items-center space-x-5">
                  <RadioGroupItem value="autopay" id="autopay" />
                  <Label
                    htmlFor="autopay"
                    className="text-lg text-text-gray font-semibold"
                  >
                    AutoPay
                  </Label>
                </div>
                <div className="flex items-center space-x-5">
                  <RadioGroupItem value="invoice" id="invoice" />
                  <Label
                    htmlFor="invoice"
                    className="text-lg text-text-gray font-semibold"
                  >
                    Invoice
                  </Label>
                </div>
              </RadioGroup>
              {errors.paymentMethod && (
                <p className="text-red-500 text-sm">{errors.paymentMethod}</p>
              )}
            </div>
          </div>

          <div className="flex flex-col w-full md:w-1/2 items-start gap-5">
            <div className="w-full flex flex-col items-start gap-1">
              <Label
                htmlFor="specificDetails"
                className="text-xl font-semibold text-text-gray"
              >
                More Specific, If Applicable
              </Label>
              <Input
                id="specific-details"
                name="specificDetails"
                value={formData.specificDetails}
                onChange={handleChange}
                placeholder="Enter details (Optional)"
                className="w-full bg-blue-50 py-6 rounded-none text-base"
              />
              {errors.specificDetails && (
                <p className="text-red-500 text-sm">{errors.specificDetails}</p>
              )}
            </div>

            <div className="w-full flex flex-col items-start gap-1">
              <Label
                htmlFor="loanAmount"
                className="text-xl font-semibold text-text-gray"
              >
                Loan Amount
              </Label>
              <Input
                id="loan-amount"
                name="loanAmount"
                value={formData.loanAmount}
                onChange={handleChange}
                placeholder="Enter loan amount"
                className="w-full bg-blue-50 py-6 rounded-none text-base"
              />
              {errors.loanAmount && (
                <p className="text-red-500 text-sm">{errors.loanAmount}</p>
              )}
            </div>

            <div className="w-full flex flex-col items-start gap-1">
              <Label
                htmlFor="loanTerm"
                className="text-xl font-semibold text-text-gray"
              >
                Loan Term (months)
              </Label>
              <Input
                id="loan-term"
                name="loanTerm"
                value={formData.loanTerm}
                onChange={handleChange}
                placeholder="Enter term in months"
                className="w-full bg-blue-50 py-6 rounded-none text-base"
              />
              {errors.loanTerm && (
                <p className="text-red-500 text-sm">{errors.loanTerm}</p>
              )}
            </div>

            <div className="w-full mt-5">
              <button
                type="submit"
                className="bg-bg-secondary text-center py-[11px] w-full text-2xl text-white font-semibold"
              >
                Continue
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoanInfoForm;
