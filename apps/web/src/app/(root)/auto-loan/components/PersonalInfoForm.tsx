"use client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React, { useState } from "react";
import { z } from "zod";
import BasicRequirement from "./BasicRequirement";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { updateForm } from "@/redux/store/personalInfoSlice";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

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

  email: z.string().nonempty("Email is required").email("Invalid email format"),
  phone: z
    .string()
    .nonempty("Phone is required")
    .regex(/^\+?[0-9]{10,15}$/, "Invalid phone number"),
  maritalStatus: z.string().nonempty("Marital Status is required"),
  address: z.string().nonempty("Address is required"),
  streetAddress: z.string().nonempty("Street Address is required"),

  city: z.string().nonempty("City is required"),
  zipCode: z.string().nonempty("ZIP Code is required"),
  livingYear: z
    .string()
    .nonempty("Please fill up the year you have been living in this address"),
  presentEmp: z.string().nonempty("Present Employer is required"),
  occupation: z.string().nonempty("Occupation is required"),

  grossIncome: z
    .string()
    .nonempty("Monthly Gross Income is required")
    .regex(/^\d+$/, "Monthly Gross Income should be a number"),
  yearlyIncome: z
    .string()
    .nonempty("Yearly Income is required")
    .regex(/^\d+$/, "Yearly Income should be a number"),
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

  const handleRadioChange = (value: string) => {
    dispatch(updateForm({ maritalStatus: value }));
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
          className="flex flex-col  items-center w-full justify-between gap-6"
        >
          <div className="flex flex-col md:flex-row w-full  items-center justify-between gap-6 md:gap-10">
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="fname" className="text-lg font-normal">
                Full Name
              </Label>
              <Input
                id="fname"
                name="fname"
                value={formData.fname}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full py-6"
              />
              {errors.fname && (
                <p className="text-red-500 text-sm">{errors.fname}</p>
              )}
            </div>

            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="dob" className="text-lg font-normal">
                Date of Birth
              </Label>
              <Input
                id="dob"
                name="dob"
                type="date"
                value={formData.dob}
                onChange={handleChange}
                placeholder="Enter your date of birth"
                className="w-full  py-6 "
              />
              {errors.dob && (
                <p className="text-red-500 text-sm">{errors.dob}</p>
              )}
            </div>
          </div>

          <div className="flex flex-col md:flex-row w-full  items-center justify-between gap-6 md:gap-10">
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="email" className="text-lg font-normal">
                E-mail
              </Label>
              <Input
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="myname@gmail.com"
                className="w-full  py-6"
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email}</p>
              )}
            </div>
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="phone" className="text-lg font-normal">
                Phone
              </Label>
              <Input
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="++001365644"
                className="w-full py-6 "
              />
              {errors.phone && (
                <p className="text-red-500 text-sm">{errors.phone}</p>
              )}
            </div>
          </div>

          <div className="w-full">
            <Label htmlFor="maritalStatus" className="text-lg  font-normal">
              Marital Status
            </Label>

            <RadioGroup
              name="maritalStatus"
              value={formData.maritalStatus}
              onValueChange={handleRadioChange}
              className="py-3  w-full flex items-center justify-between"
            >
              <div className="flex items-center space-x-5">
                <RadioGroupItem value="single" id="single" />
                <Label
                  htmlFor="single"
                  className="text-lg text-text-gray font-semibold"
                >
                  Single
                </Label>
              </div>
              <div className="flex items-center space-x-5">
                <RadioGroupItem value="married" id="married" />
                <Label
                  htmlFor="married"
                  className="text-lg text-text-gray font-semibold"
                >
                  Married
                </Label>
              </div>
              <div className="flex items-center space-x-5">
                <RadioGroupItem value="other" id="other" />
                <Label
                  htmlFor="other"
                  className="text-lg text-text-gray font-semibold"
                >
                  Other
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="address" className="text-lg font-normal">
              Address
            </Label>
            <Input
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder=""
              className="w-full  py-6"
            />
            {errors.address && (
              <p className="text-red-500 text-sm">{errors.address}</p>
            )}
          </div>

          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="streetAddress" className="text-lg font-normal">
              Street Address
            </Label>
            <Input
              id="streetAddress"
              name="streetAddress"
              value={formData.streetAddress}
              onChange={handleChange}
              placeholder=""
              className="w-full  py-6"
            />
            {errors.streetAddress && (
              <p className="text-red-500 text-sm">{errors.streetAddress}</p>
            )}
          </div>

          <div className="flex flex-col md:flex-row w-full  items-center justify-between gap-6 md:gap-10">
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="city" className="text-lg font-normal">
                City
              </Label>
              <Input
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Enter City"
                className="w-full py-6 "
              />
              {errors.city && (
                <p className="text-red-500 text-sm">{errors.city}</p>
              )}
            </div>
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="zipCode" className="text-lg font-normal">
                ZIP Code
              </Label>
              <Input
                id="zipCode"
                name="zipCode"
                value={formData.zipCode}
                onChange={handleChange}
                placeholder="++0000012000"
                className="w-full  py-6 "
              />
              {errors.zipCode && (
                <p className="text-red-500 text-sm">{errors.zipCode}</p>
              )}
            </div>
          </div>

          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="livingYear" className="text-lg font-normal">
              How ong have you lived in your given address?
            </Label>
            <Input
              id="livingYear"
              name="livingYear"
              value={formData.livingYear}
              onChange={handleChange}
              placeholder=""
              className="w-full  py-6"
            />
            {errors.livingYear && (
              <p className="text-red-500 text-sm">{errors.livingYear}</p>
            )}
          </div>

          <div className="flex flex-col md:flex-row w-full  items-center justify-between gap-6 md:gap-10">
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="presentEmp" className="text-lg font-normal">
                Present Employer
              </Label>
              <Input
                id="presentEmp"
                name="presentEmp"
                value={formData.presentEmp}
                onChange={handleChange}
                placeholder="Amazon"
                className="w-full py-6 "
              />
              {errors.presentEmp && (
                <p className="text-red-500 text-sm">{errors.presentEmp}</p>
              )}
            </div>
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="occupation" className="text-lg font-normal">
                Occupation
              </Label>
              <Input
                id="occupation"
                name="occupation"
                value={formData.occupation}
                onChange={handleChange}
                placeholder="Admin"
                className="w-ful py-6 "
              />
              {errors.occupation && (
                <p className="text-red-500 text-sm">{errors.occupation}</p>
              )}
            </div>
          </div>

          <div className="flex flex-col md:flex-row w-full  items-center justify-between gap-6 md:gap-10">
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="grossIncome" className="text-lg font-normal">
                Monthly Gross Income
              </Label>
              <Input
                id="grossIncome"
                name="grossIncome"
                value={formData.grossIncome}
                onChange={handleChange}
                placeholder="Enter your monthly gross income"
                className="w-fulpy-6"
              />
              {errors.grossIncome && (
                <p className="text-red-500 text-sm">{errors.grossIncome}</p>
              )}
            </div>
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="yearlyIncome" className="text-lg font-normal">
                Yearly Income
              </Label>
              <Input
                id="yearlyIncome"
                name="yearlyIncome"
                value={formData.yearlyIncome}
                onChange={handleChange}
                placeholder="Enter your yearly income"
                className="w-fulpy-6"
              />
              {errors.yearlyIncome && (
                <p className="text-red-500 text-sm">{errors.yearlyIncome}</p>
              )}
            </div>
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

export default PersonalInfoForm;
