"use client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RootState } from "@/redux/store";
import { updateForm } from "@/redux/store/loanFormSlice";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { z } from "zod";
import BasicRequirement from "./BasicRequirement";

type TabName = "personal-info" | "loan-info" | "security-info" | "confirm";

interface LoanInfoFormProps {
  setActiveTab: (tab: TabName) => void;
}

const loanInfoSchema = z.object({
  applicationType: z.string().nonempty("Application type is required"),
  loanPurpose: z.string().nonempty("Loan purpose is required"),
  source: z.string().nonempty("Source is required"),
  paymentMethod: z.string().nonempty("Payment method is required"),
  rateType: z.string().nonempty("Preferred Interest Rate Type is required"),
  loanAmount: z
    .string()
    .nonempty("Loan amount is required")
    .refine((value) => !isNaN(Number(value)), "Loan amount must be a number"),
  loanTerm: z.string().nonempty("Loan term is required"),
});

const LoanInfoForm: React.FC<LoanInfoFormProps> = ({ setActiveTab }) => {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const dispatch = useDispatch();
  const [isMounted, setIsMounted] = useState(false);
  const formData = useSelector((state: RootState) => state.loanForm);
  console.log(formData);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    dispatch(updateForm({ [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    dispatch(updateForm({ [name]: value }));
  };

  const handleRadioChange = (value: string) => {
    dispatch(updateForm({ paymentMethod: value }));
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

  if (!isMounted) {
    return null;
  }

  return (
    <div className="flex flex-col items-center justify-center gap-10 w-full">
      <BasicRequirement />
      <div className="w-full">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center w-full justify-between gap-6"
        >
          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="applicationType" className="text-lg  font-normal">
              Application Type
            </Label>
            <Select
              name="applicationType"
              value={formData.applicationType}
              onValueChange={(value) =>
                handleSelectChange("applicationType", value)
              }
            >
              <SelectTrigger className="w-full py-6">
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
          <div className="flex flex-col md:flex-row w-full  items-center justify-between gap-6  md:gap-10">
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="loanAmount" className="text-lg  font-normal">
                Loan Amount
              </Label>
              <Input
                id="loan-amount"
                name="loanAmount"
                value={formData.loanAmount}
                onChange={handleChange}
                placeholder="Type Here"
                className="w-full  py-6 "
              />
              {errors.loanAmount && (
                <p className="text-red-500 text-sm">{errors.loanAmount}</p>
              )}
            </div>

            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="loanTerm" className="text-lg  font-normal">
                Loan Term
              </Label>
              <Select
                name="loanTerm"
                value={formData.loanTerm}
                onValueChange={(value) => handleSelectChange("loanTerm", value)}
              >
                <SelectTrigger className="w-full  py-6 ">
                  <SelectValue placeholder="Select Term" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="annually">Annually</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              {errors.loanTerm && (
                <p className="text-red-500 text-sm">{errors.loanTerm}</p>
              )}
            </div>
          </div>
          <div className="flex flex-col md:flex-row w-full  items-center justify-between gap-6 md:gap-10">
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="rateType" className="text-lg font-normal">
                Preferred Interest Rate Type
              </Label>
              <Input
                id="rateType"
                name="rateType"
                value={formData.rateType}
                onChange={handleChange}
                placeholder="Type Rate"
                className="w-full  py-6 "
              />

              {errors.rateType && (
                <p className="text-red-500 text-sm">{errors.rateType}</p>
              )}
            </div>
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="loanPurpose" className="text-lg  font-normal">
                Primary Loan Purpose
              </Label>
              <Select
                name="loanPurpose"
                value={formData.loanPurpose}
                onValueChange={(value) =>
                  handleSelectChange("loanPurpose", value)
                }
              >
                <SelectTrigger className="w-full py-6">
                  <SelectValue placeholder="Type Purpose" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="auto-loan-refinance">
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
          </div>

          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="source" className="text-lg  font-normal">
              How Did You Hear About Us?
            </Label>
            <Select
              name="source"
              value={formData.source}
              onValueChange={(value) => handleSelectChange("source", value)}
            >
              <SelectTrigger className="w-full py-6">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="website">Website</SelectItem>
                  <SelectItem value="facebook">Facebook</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
            {errors.source && (
              <p className="text-red-500 text-sm">{errors.source}</p>
            )}
          </div>

          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="paymentMethod" className="text-lg  font-normal">
              Payment Method
            </Label>
            <RadioGroup
              name="paymentMethod"
              value={formData.paymentMethod}
              onValueChange={handleRadioChange}
              className="py-3  w-full flex items-start gap-10 sm:gap-16"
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

          <div className="w-full">
            <button
              type="submit"
              className="rounded-md bg-[#2563EB] text-center py-[8px] w-full text-xl text-white font-semibold"
            >
              Save and Next
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoanInfoForm;
