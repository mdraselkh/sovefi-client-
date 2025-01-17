"use client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React, { useState } from "react";
import { z } from "zod";
import BasicRequirement from "./BasicRequirement";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { updateForm } from "@/redux/store/securityInfoSlice";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

type TabName = "personal-info" | "loan-info" | "security-info" | "confirm";

interface securityInfoFormProps {
  setActiveTab: (tab: TabName) => void;
  activeTab?: string;
}

const securityInfoSchema = z.object({
  collateralType: z.string().nonempty("Collateral Type is required"),
  collateralDesc: z.string().nonempty("Collateral Description is required"),
  estimatedValue: z
    .string()
    .nonempty("Estimated Value of Collateral is required")
    .regex(/^\d+$/, "Estimated Value of Collateral should be a number"),
  guarantorName: z.string().nonempty("Guarantor's Name is required"),
  contactInfo: z.string().nonempty("Guarantor's Contact Info is required"),
  guarantorRel: z
    .string()
    .nonempty("Guarantor's Relationship to Applicant is required"),
});

const SecurityInfoForm: React.FC<securityInfoFormProps> = ({
  setActiveTab,
  activeTab,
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

  const handleRadioChange = (value: string) => {
    dispatch(updateForm({ collateralType: value }));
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
     
        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center w-full justify-between gap-6"
        >
          <div className="w-full">
            <Label htmlFor="collateralType" className="text-lg  font-normal">
              Collateral Type (If Any)
            </Label>

            <RadioGroup
              name="collateralType"
              value={formData.collateralType}
              onValueChange={handleRadioChange}
              className="py-3 w-full flex flex-col items-start sm:flex-row  sm:items-center justify-between font-normal"
            >
              <div className="flex items-center space-x-5">
                <RadioGroupItem value="property" id="property" />
                <Label htmlFor="property">Property</Label>
              </div>
              <div className="flex items-center space-x-5">
                <RadioGroupItem value="vehicle" id="vehicle" />
                <Label htmlFor="vehicle">Vehicle</Label>
              </div>
              <div className="flex items-center space-x-5">
                <RadioGroupItem value="savings" id="savings" />
                <Label htmlFor="savings">Savings/Investment</Label>
              </div>
              <div className="flex items-center space-x-5">
                <RadioGroupItem value="other" id="other" />
                <Label htmlFor="other">Other</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="collateralDesc" className="text-lg font-normal">
              Collateral Description
            </Label>
            <Input
              id="collateralDesc"
              name="collateralDesc"
              value={formData.collateralDesc}
              onChange={handleChange}
              placeholder="Includes details like make model,registration, or account number if applicable. "
              className="w-full py-6"
            />
            {errors.collateralDesc && (
              <p className="text-red-500 text-sm">{errors.collateralDesc}</p>
            )}
          </div>
          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="estimatedValue" className="text-lg font-normal">
              Estimated Value of Collateral
            </Label>
            <Input
              id="estimatedValue"
              name="estimatedValue"
              value={formData.estimatedValue}
              onChange={handleChange}
              placeholder=""
              className="w-full py-6"
            />
            {errors.estimatedValue && (
              <p className="text-red-500 text-sm">{errors.estimatedValue}</p>
            )}
          </div>
          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="guarantorName" className="text-lg font-normal">
              Guarantor&apos;s Full Name
            </Label>
            <Input
              id="guarantorName"
              name="guarantorName"
              value={formData.guarantorName}
              onChange={handleChange}
              placeholder=""
              className="w-full py-6"
            />
            {errors.guarantorName && (
              <p className="text-red-500 text-sm">{errors.guarantorName}</p>
            )}
          </div>
          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="contactInfo" className="text-lg font-normal">
              Guarantor&apos;s Contact Information
            </Label>
            <Input
              id="contactInfo"
              name="contactInfo"
              value={formData.contactInfo}
              onChange={handleChange}
              placeholder=""
              className="w-full py-6"
            />
            {errors.contactInfo && (
              <p className="text-red-500 text-sm">{errors.contactInfo}</p>
            )}
          </div>
          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="guarantorRel" className="text-lg font-normal">
              Guarantor&apos;s Relationship to Applicant
            </Label>
            <Input
              id="guarantorRel"
              name="guarantorRel"
              value={formData.guarantorRel}
              onChange={handleChange}
              placeholder=""
              className="w-full py-6"
            />
            {errors.guarantorRel && (
              <p className="text-red-500 text-sm">{errors.guarantorRel}</p>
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
  );
};

export default SecurityInfoForm;
