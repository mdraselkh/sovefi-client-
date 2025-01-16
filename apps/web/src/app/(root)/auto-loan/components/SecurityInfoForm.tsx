"use client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React, { useState } from "react";
import { z } from "zod";
import BasicRequirement from "./BasicRequirement";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { updateForm } from "@/redux/store/securityInfoSlice";

type TabName = "personal-info" | "loan-info" | "security-info" | "confirm";

interface securityInfoFormProps {
  setActiveTab: (tab: TabName) => void;
}

const securityInfoSchema = z.object({
  nid: z
    .string()
    .nonempty("Passport or NID Number is required")
    .regex(/^\d+$/, "Passport or NID Number should be a number"),
  driverLicense: z
    .string()
    .nonempty("Driver's License Number is required")
    .regex(/^\d+$/, "Driver's License Number should be a number"),
  bankState: z.string().nonempty("Bank Statement is required"),
  taxId: z
    .string()
    .nonempty("Taxpayer ID Number is required")
    .regex(/^\d+$/, "Taxpayer ID Number should be a number"),
  sign: z.string().nonempty("Digital Signature is required"),
});

const SecurityInfoForm: React.FC<securityInfoFormProps> = ({
  setActiveTab,
}) => {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const dispatch = useDispatch();
  const formData = useSelector((state: RootState) => state.securityinfo);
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

    const result = securityInfoSchema.safeParse(formData);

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
    setActiveTab("security-info");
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
            <div className="w-full flex flex-col items-start gap-1">
              <Label
                htmlFor="nid"
                className="text-xl font-semibold text-text-gray"
              >
                Passport or National ID Number
              </Label>
              <Input
                id="nid"
                name="nid"
                value={formData.nid}
                onChange={handleChange}
                placeholder="Enter your passport or NID number"
                className="w-full bg-blue-50 py-6 rounded-none text-base"
              />
              {errors.nid && (
                <p className="text-red-500 text-sm">{errors.nid}</p>
              )}
            </div>

            <div className="w-full flex flex-col items-start gap-1">
              <Label
                htmlFor="driverLicense"
                className="text-xl font-semibold text-text-gray"
              >
                Driver&apos;s License Number
              </Label>
              <Input
                id="driverLicense"
                name="driverLicense"
                value={formData.driverLicense}
                onChange={handleChange}
                placeholder="Enter your driver's license number"
                className="w-full bg-blue-50 py-6 rounded-none text-base"
              />
              {errors.driverLicense && (
                <p className="text-red-500 text-sm">{errors.driverLicense}</p>
              )}
            </div>
            <div className="w-full flex flex-col items-start gap-1">
              <Label
                htmlFor="bankState"
                className="text-xl font-semibold text-text-gray"
              >
                Bank Statement
              </Label>
              <Input
                id="bankState"
                name="bankState"
                value={formData.bankState}
                onChange={handleChange}
                placeholder="Enter your bank statement"
                className="w-full bg-blue-50 py-6 rounded-none text-base"
              />
              {errors.bankState && (
                <p className="text-red-500 text-sm">{errors.bankState}</p>
              )}
            </div>
          </div>

          <div className="flex flex-col w-full md:w-1/2 items-start gap-4">
            <div className="w-full flex flex-col items-start gap-1">
              <Label
                htmlFor="taxId"
                className="text-xl font-semibold text-text-gray"
              >
                Taxpayer ID Number
              </Label>
              <Input
                id="taxId"
                name="taxId"
                value={formData.taxId}
                onChange={handleChange}
                placeholder="Enter your tax ID number"
                className="w-full bg-blue-50 py-6 rounded-none text-base"
              />
              {errors.taxId && (
                <p className="text-red-500 text-sm">{errors.taxId}</p>
              )}
            </div>

            <div className="w-full flex flex-col items-start gap-1">
              <Label
                htmlFor="sign"
                className="text-xl font-semibold text-text-gray"
              >
                Digital Signature
              </Label>
              <Input
                id="sign"
                name="sign"
                value={formData.sign}
                onChange={handleChange}
                placeholder="Type your full name here"
                className="w-full bg-blue-50 py-6 rounded-none text-base"
              />
              {errors.sign && (
                <p className="text-red-500 text-sm">{errors.sign}</p>
              )}
            </div>

            <div className="w-full mt-6">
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

export default SecurityInfoForm;
