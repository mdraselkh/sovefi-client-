"use client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React, { useState } from "react";
import { z } from "zod";
import BasicRequirement from "./BasicRequirement";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { updateForm } from "@/redux/store/personalInfoSlice";

type TabName = "personal-info" | "loan-info" | "security-info" | "confirm";

interface personalInfoFormProps {
  setActiveTab: (tab: TabName) => void;
}

const personalInfoSchema = z.object({
  fname: z.string().nonempty("Full Name is required"),
  dob: z
    .string()
    .nonempty("Date Of Birth is required")
    .refine((val) => !isNaN(Date.parse(val)), "Invalid date of birth"),
  socialSecurity: z
    .string()
    .nonempty("Social Security Number is required")
    .regex(/^\d{9}$/, "Social Security Number should be exactly 9 digits"),

  address: z.string().nonempty("Address is required"),
  email: z.string().nonempty("Email is required").email("Invalid email format"),
  phone: z
    .string()
    .nonempty("Phone is required")
    .regex(/^\+?[0-9]{10,15}$/, "Invalid phone number"),
  empDetails: z.string().nonempty("Employment details is required"),

  grossIncome: z
    .string()
    .nonempty("Monthly Gross Income is required")
    .regex(/^\d+$/, "Monthly Gross Income should be a number"),
  otherIncome: z
    .string()
    .nonempty("Other Sources of Income is required")
    .regex(/^\d+$/, "Other Sources of Income should be a number"),
  bankInfo: z.string().nonempty("Banking Information is required"),
  amount: z
    .string()
    .nonempty("Down Payment Amount is required")
    .regex(/^\d+$/, "Down Payment Amount should be a number"),
});

const PersonalInfoForm: React.FC<personalInfoFormProps> = ({
  setActiveTab,
}) => {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const dispatch = useDispatch();
  const formData = useSelector((state: RootState) => state.personalinfo);
  console.log(formData);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    dispatch(updateForm({ [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const result = personalInfoSchema.safeParse(formData);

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
    setActiveTab("personal-info");
  };

  return (
    <div className="w-full">
      <BasicRequirement />

      <div className="w-full py-10">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row items-center w-full justify-between gap-5 md:gap-16"
        >
          <div className="flex flex-col w-full md:w-1/2 items-start gap-4">
            <div className="w-full flex flex-col items-start gap-2">
              <Label
                htmlFor="fname"
                className="text-xl font-semibold text-text-gray"
              >
                Full Name
              </Label>
              <Input
                id="fname"
                name="fname"
                value={formData.fname}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full bg-blue-50 py-6 rounded-none text-base"
              />
              {errors.fname && (
                <p className="text-red-500 text-sm">{errors.fname}</p>
              )}
            </div>

            <div className="w-full flex flex-col items-start gap-1">
              <Label
                htmlFor="dob"
                className="text-xl font-semibold text-text-gray"
              >
                Date of Birth
              </Label>
              <Input
                id="dob"
                name="dob"
                type="date"
                value={formData.dob}
                onChange={handleChange}
                placeholder="Enter your date of birth"
                className="w-full bg-blue-50 py-6 rounded-none text-base text-text-gray"
              />
              {errors.dob && (
                <p className="text-red-500 text-sm">{errors.dob}</p>
              )}
            </div>

            <div className="w-full flex flex-col items-start gap-1">
              <Label
                htmlFor="socialSecurity"
                className="text-xl font-semibold text-text-gray"
              >
                Social Security Number (SSN)
              </Label>
              <Input
                id="socialSecurity"
                name="socialSecurity"
                value={formData.socialSecurity}
                onChange={handleChange}
                placeholder="Enter your social security number"
                className="w-full bg-blue-50 py-6 rounded-none text-base"
              />
              {errors.socialSecurity && (
                <p className="text-red-500 text-sm">{errors.socialSecurity}</p>
              )}
            </div>
            <div className="w-full flex flex-col items-start gap-1">
              <Label
                htmlFor="address"
                className="text-xl font-semibold text-text-gray"
              >
                Current Address
              </Label>
              <Input
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter your address"
                className="w-full bg-blue-50 py-6 rounded-none text-base"
              />
              {errors.address && (
                <p className="text-red-500 text-sm">{errors.address}</p>
              )}
            </div>
            <div className="w-full flex flex-col items-start gap-1">
              <Label
                htmlFor="email"
                className="text-xl font-semibold text-text-gray"
              >
                Email Address
              </Label>
              <Input
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                className="w-full bg-blue-50 py-6 rounded-none text-base"
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email}</p>
              )}
            </div>
            <div className="w-full flex flex-col items-start gap-1">
              <Label
                htmlFor="phone"
                className="text-xl font-semibold text-text-gray"
              >
                Phone Number
              </Label>
              <Input
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                className="w-full bg-blue-50 py-6 rounded-none text-base"
              />
              {errors.phone && (
                <p className="text-red-500 text-sm">{errors.phone}</p>
              )}
            </div>
          </div>

          <div className="flex flex-col w-full md:w-1/2 items-start gap-4">
            <div className="w-full flex flex-col items-start gap-1">
              <Label
                htmlFor="empDetails"
                className="text-xl font-semibold text-text-gray"
              >
                Employment Details
              </Label>
              <Input
                id="empDetails"
                name="empDetails"
                value={formData.empDetails}
                onChange={handleChange}
                placeholder="Enter your employment details"
                className="w-full bg-blue-50 py-6 rounded-none text-base"
              />
              {errors.empDetails && (
                <p className="text-red-500 text-sm">{errors.empDetails}</p>
              )}
            </div>

            <div className="w-full flex flex-col items-start gap-1">
              <Label
                htmlFor="grossIncome"
                className="text-xl font-semibold text-text-gray"
              >
                Monthly Gross Income
              </Label>
              <Input
                id="grossIncome"
                name="grossIncome"
                value={formData.grossIncome}
                onChange={handleChange}
                placeholder="Enter your monthly gross income"
                className="w-full bg-blue-50 py-6 rounded-none text-base"
              />
              {errors.grossIncome && (
                <p className="text-red-500 text-sm">{errors.grossIncome}</p>
              )}
            </div>

            <div className="w-full flex flex-col items-start gap-1">
              <Label
                htmlFor="otherIncome"
                className="text-xl font-semibold text-text-gray"
              >
                Other Sources of Income
              </Label>
              <Input
                id="otherIncome"
                name="otherIncome"
                value={formData.otherIncome}
                onChange={handleChange}
                placeholder="Enter term in months"
                className="w-full bg-blue-50 py-6 rounded-none text-base"
              />
              {errors.otherIncome && (
                <p className="text-red-500 text-sm">{errors.otherIncome}</p>
              )}
            </div>
            <div className="w-full flex flex-col items-start gap-1">
              <Label
                htmlFor="bankInfo"
                className="text-xl font-semibold text-text-gray"
              >
                Banking Information
              </Label>
              <Input
                id="bankInfo"
                name="bankInfo"
                value={formData.bankInfo}
                onChange={handleChange}
                placeholder="Enter your banking information"
                className="w-full bg-blue-50 py-6 rounded-none text-base"
              />
              {errors.bankInfo && (
                <p className="text-red-500 text-sm">{errors.bankInfo}</p>
              )}
            </div>
            <div className="w-full flex flex-col items-start gap-1">
              <Label
                htmlFor="amount"
                className="text-xl font-semibold text-text-gray"
              >
                Down Payment Amount
              </Label>
              <Input
                id="amount"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="Enter your down payment amount"
                className="w-full bg-blue-50 py-6 rounded-none text-base"
              />
              {errors.amount && (
                <p className="text-red-500 text-sm">{errors.amount}</p>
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

export default PersonalInfoForm;
