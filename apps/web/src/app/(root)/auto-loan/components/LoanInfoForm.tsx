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
import { toast } from "sonner";
import { z } from "zod";

type TabName = "personal-info" | "loan-info" | "security-info" | "confirm";

interface LoanInfoFormProps {
  setActiveTab: (tab: TabName) => void;
  activeTab?: string;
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

const LoanInfoForm: React.FC<LoanInfoFormProps> = ({
  setActiveTab,
  activeTab,
}) => {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const dispatch = useDispatch();
  const [isMounted, setIsMounted] = useState(false);
  const formData = useSelector((state: RootState) => state.loanForm);
  console.log(formData);

  useEffect(() => {
    setIsMounted(true);
  }, []);



  const handleRadioChange = (name: string, value: string) => {
    dispatch(updateForm({ paymentMethod: value }));
    const fieldSchema = z.object({
      [name]: loanInfoSchema.shape[name as keyof typeof loanInfoSchema.shape],
    });
  
    const result = fieldSchema.safeParse({ [name]: value });
  
    setErrors((prevErrors) => {
      const updatedErrors = { ...prevErrors };
  
      if (result.success) {
      
        delete updatedErrors[name];
      } else {
      
        updatedErrors[name] = result.error.errors[0]?.message || "Invalid value";
      }
  
      return updatedErrors;
    });
  };
  


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
  
      // setFormData((prev) => ({
      //   ...prev,
      //   [name]: value,
      // }));
      dispatch(updateForm({ [name]: value }));
  
      const fieldSchema = z.object({
        [name]:
          loanInfoSchema.shape[name as keyof typeof loanInfoSchema.shape],
      });
  
      const result = fieldSchema.safeParse({ [name]: value });
  
      setErrors((prevErrors) => {
        const updatedErrors = { ...prevErrors };
  
        if (result.success) {
          delete updatedErrors[name];
        }
  
        return updatedErrors;
      });
    };
  
    const handleSelectChange = (name: string, value: string) => {
      // setFormData((prev) => ({
      //   ...prev,
      //   [name]: value,
      // }));
      dispatch(updateForm({ [name]: value }));
  
      const fieldSchema = z.object({
        [name]:
          loanInfoSchema.shape[name as keyof typeof loanInfoSchema.shape],
      });
  
      const result = fieldSchema.safeParse({ [name]: value });
  
      setErrors((prevErrors) => {
        const updatedErrors = { ...prevErrors };
  
        if (result.success) {
          delete updatedErrors[name];
        }
  
        return updatedErrors;
      });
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
    toast.success('LoanInfo Form submitted successfully');
    setActiveTab("loan-info");
  };

  if (!isMounted) {
    return null;
  }

  return (
    <div className="flex flex-col items-center justify-center gap-10 w-full">
      <div className="w-full">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center w-full justify-between gap-6"
        >
          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="applicationType" className="text-lg  font-normal">
              Application Type <span className="text-red-500 text-xl">*</span>
            </Label>
            <Select
              name="applicationType"
              value={formData.applicationType}
              onValueChange={(value) =>
                handleSelectChange("applicationType", value)
              }
              disabled={activeTab === 'confirm'}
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
          <div className="flex flex-col md:flex-row w-full  items-start justify-between gap-6  md:gap-10">
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="loanAmount" className="text-lg  font-normal">
                Loan Amount <span className="text-red-500 text-xl">*</span>
              </Label>
              <Input
                id="loan-amount"
                name="loanAmount"
                value={formData.loanAmount}
                onChange={handleChange}
                placeholder="Type Here"
                className="w-full  py-6 "
                readOnly={activeTab === "confirm"}
              />
              {errors.loanAmount && (
                <p className="text-red-500 text-sm">{errors.loanAmount}</p>
              )}
            </div>

            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="loanTerm" className="text-lg  font-normal">
                Loan Term <span className="text-red-500 text-xl">*</span>
              </Label>
              <Select
                name="loanTerm"
                value={formData.loanTerm}
                onValueChange={(value) => handleSelectChange("loanTerm", value)}
              disabled={activeTab === 'confirm'}

              >
                <SelectTrigger className="w-full  py-6 ">
                  <SelectValue placeholder="Select Term" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="36-months">36 Months</SelectItem>
                    <SelectItem value="48-months">48 Months</SelectItem>
                    <SelectItem value="60-months">60 Months</SelectItem>
                    <SelectItem value="72-months">72 Months</SelectItem>
                    <SelectItem value="84-months">84 Months</SelectItem>
                    <SelectItem value="96-months">96 Months</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              {errors.loanTerm && (
                <p className="text-red-500 text-sm">{errors.loanTerm}</p>
              )}
            </div>
          </div>
          <div className="flex flex-col md:flex-row w-full  items-start justify-between gap-6 md:gap-10">
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="rateType" className="text-lg font-normal">
                Preferred Interest Rate Type <span className="text-red-500 text-xl">*</span>
              </Label>
              <Input
                id="rateType"
                name="rateType"
                value={formData.rateType}
                onChange={handleChange}
                placeholder="Type Rate"
                className="w-full  py-6 "
                readOnly={activeTab === "confirm"}
              />

              {errors.rateType && (
                <p className="text-red-500 text-sm">{errors.rateType}</p>
              )}
            </div>
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="loanPurpose" className="text-lg  font-normal">
                Primary Loan Purpose <span className="text-red-500 text-xl">*</span>
              </Label>
              <Select
                name="loanPurpose"
                value={formData.loanPurpose}
                onValueChange={(value) =>
                  handleSelectChange("loanPurpose", value)
                }
              disabled={activeTab === 'confirm'}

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
              How Did You Hear About Us? <span className="text-red-500 text-xl">*</span>
            </Label>
            <Select
              name="source"
              value={formData.source}
              onValueChange={(value) => handleSelectChange("source", value)}
              disabled={activeTab === 'confirm'}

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
              Payment Method <span className="text-red-500 text-xl">*</span>
            </Label>
            <RadioGroup
              name="paymentMethod"
              value={formData.paymentMethod}
              onValueChange={(value) => handleRadioChange("paymentMethod", value)}
              className="py-3  w-full flex items-start gap-10 sm:gap-16"
              disabled={activeTab === 'confirm'}

            >
              <div className="flex items-center space-x-5">
                <RadioGroupItem value="autopay" id="autopay" />
                <Label htmlFor="autopay">AutoPay</Label>
              </div>
              <div className="flex items-center space-x-5">
                <RadioGroupItem value="invoice" id="invoice" />
                <Label htmlFor="invoice">Invoice</Label>
              </div>
            </RadioGroup>
            {errors.paymentMethod && (
              <p className="text-red-500 text-sm">{errors.paymentMethod}</p>
            )}
          </div>
          {activeTab !== "confirm" && (
            <div className="w-full">
              <button
                type="submit"
                className="rounded-md bg-[#2563EB] text-center py-[8px] w-full text-xl text-white font-semibold"
              >
                Save and Next
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default LoanInfoForm;
