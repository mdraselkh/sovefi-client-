"use client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React, { useState } from "react";
import { z } from "zod";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { updateForm } from "@/redux/store/personalInfoSlice";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";

type TabName = "personal-info" | "loan-info" | "security-info" | "confirm";

interface personalInfoFormProps {
  setActiveTab: (tab: TabName) => void;
  activeTab?: string;
}

const personalInfoSchema = z.object({
  fname: z.string().nonempty("Full Name is required"),
  dob: z
    .string()
    .nonempty("Date of Birth is required")

    .refine(
      (val) => /^(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])\/\d{4}$/.test(val),
      "Date must be in MM/DD/YYYY format with valid month (01-12)"
    )
    .refine((val) => {
      const [month, day, year] = val.split("/").map(Number);
      if (month < 1 || month > 12) return false;
      const date = new Date(year, month - 1, day);
      return (
        date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day
      );
    }, "Invalid date - please check month and day values")
    .refine((val) => {
      const [month, day, year] = val.split("/").map(Number);
      const date = new Date(year, month - 1, day);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return date <= today;
    }, "Invalid date - please check month and day values"),

  email: z.string().nonempty("Email is required").email("Invalid email format"),
  phone: z
    .string()
    .nonempty("Phone is required")
    .regex(/^[+0-9]{1}[0-9\-]{9,14}$/, "Invalid phone number"),
  maritalStatus: z.string().nonempty("Marital Status is required"),
  address: z.string().nonempty("Address is required"),
  streetAddress: z.string().nonempty("Street Address is required"),

  city: z.string().nonempty("City is required"),
  zipCode: z.string().nonempty("ZIP Code is required")
  .regex(/^\d+$/, "ZIP Code should be a number"),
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
  activeTab,
}) => {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const dispatch = useDispatch();
  const formData = useSelector((state: RootState) => state.personalinfo);
  console.log(formData);

  const handleRadioChange = (name: string, value: string) => {
    dispatch(updateForm({ maritalStatus: value }));
    const fieldSchema = z.object({
      [name]: personalInfoSchema.shape[name as keyof typeof personalInfoSchema.shape],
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
          personalInfoSchema.shape[name as keyof typeof personalInfoSchema.shape],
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
    toast.success("PersonalInfo Form submitted successfully");
    setActiveTab("personal-info");
  };

  return (
    <div className="w-full">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col  items-center w-full justify-between gap-6"
      >
        <div className="flex flex-col md:flex-row w-full  items-start justify-between gap-6 md:gap-10">
          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="fname" className="text-lg font-normal">
              Full Name <span className="text-red-500 text-xl">*</span>
            </Label>
            <Input
              id="fname"
              name="fname"
              value={formData.fname}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full py-6"
              readOnly={activeTab === "confirm"}
            />
            {errors.fname && (
              <p className="text-red-500 text-sm">{errors.fname}</p>
            )}
          </div>

          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="dob" className="text-lg font-normal">
              Date of Birth <span className="text-red-500 text-xl">*</span>
            </Label>
            <Input
              id="dob"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              placeholder="mm/dd/yyyy"
              className="w-full  py-6 "
              readOnly={activeTab === "confirm"}
            />
            {errors.dob && <p className="text-red-500 text-sm">{errors.dob}</p>}
          </div>
        </div>

        <div className="flex flex-col md:flex-row w-full  items-start justify-between gap-6 md:gap-10">
          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="email" className="text-lg font-normal">
              E-mail <span className="text-red-500 text-xl">*</span>
            </Label>
            <Input
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="myname@gmail.com"
              className="w-full  py-6"
              readOnly={activeTab === "confirm"}
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email}</p>
            )}
          </div>
          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="phone" className="text-lg font-normal">
              Phone <span className="text-red-500 text-xl">*</span>
            </Label>
            <Input
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+013656445"
              className="w-full py-6 "
              readOnly={activeTab === "confirm"}
            />
            {errors.phone && (
              <p className="text-red-500 text-sm">{errors.phone}</p>
            )}
          </div>
        </div>

        <div className="w-full">
          <Label htmlFor="maritalStatus" className="text-lg  font-normal">
            Marital Status <span className="text-red-500 text-xl">*</span>
          </Label>

          <RadioGroup
            name="maritalStatus"
            value={formData.maritalStatus}
            onValueChange={(value) => handleRadioChange("maritalStatus", value)}
            className="py-3  w-full flex flex-col items-start sm:flex-row sm:items-center justify-between"
            disabled={activeTab === "confirm"}
          >
            <div className="flex items-center space-x-5">
              <RadioGroupItem value="single" id="single" />
              <Label htmlFor="single">Single</Label>
            </div>
            <div className="flex items-center space-x-5">
              <RadioGroupItem value="married" id="married" />
              <Label htmlFor="married">Married</Label>
            </div>
            <div className="flex items-center space-x-5">
              <RadioGroupItem value="other" id="other" />
              <Label htmlFor="other">Other</Label>
            </div>
          </RadioGroup>
        </div>

        <div className="w-full flex flex-col items-start gap-1">
          <Label htmlFor="address" className="text-lg font-normal">
            Address <span className="text-red-500 text-xl">*</span>
          </Label>
          <Input
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder=""
            className="w-full  py-6"
            readOnly={activeTab === "confirm"}
          />
          {errors.address && (
            <p className="text-red-500 text-sm">{errors.address}</p>
          )}
        </div>

        <div className="w-full flex flex-col items-start gap-1">
          <Label htmlFor="streetAddress" className="text-lg font-normal">
            Street Address <span className="text-red-500 text-xl">*</span>
          </Label>
          <Input
            id="streetAddress"
            name="streetAddress"
            value={formData.streetAddress}
            onChange={handleChange}
            placeholder=""
            className="w-full  py-6"
            readOnly={activeTab === "confirm"}
          />
          {errors.streetAddress && (
            <p className="text-red-500 text-sm">{errors.streetAddress}</p>
          )}
        </div>

        <div className="flex flex-col md:flex-row w-full  items-start justify-between gap-6 md:gap-10">
          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="city" className="text-lg font-normal">
              City <span className="text-red-500 text-xl">*</span>
            </Label>
            <Input
              id="city"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Enter City"
              className="w-full py-6 "
              readOnly={activeTab === "confirm"}
            />
            {errors.city && (
              <p className="text-red-500 text-sm">{errors.city}</p>
            )}
          </div>
          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="zipCode" className="text-lg font-normal">
              ZIP Code <span className="text-red-500 text-xl">*</span>
            </Label>
            <Input
              id="zipCode"
              name="zipCode"
              value={formData.zipCode}
              onChange={handleChange}
              placeholder="+12000"
              className="w-full  py-6 "
              readOnly={activeTab === "confirm"}
            />
            {errors.zipCode && (
              <p className="text-red-500 text-sm">{errors.zipCode}</p>
            )}
          </div>
        </div>

        <div className="w-full flex flex-col items-start gap-1">
          <Label htmlFor="livingYear" className="text-lg font-normal">
            How long have you lived in your given address? <span className="text-red-500 text-xl">*</span>
          </Label>
          <Input
            id="livingYear"
            name="livingYear"
            value={formData.livingYear}
            onChange={handleChange}
            placeholder=""
            className="w-full  py-6"
            readOnly={activeTab === "confirm"}
          />
          {errors.livingYear && (
            <p className="text-red-500 text-sm">{errors.livingYear}</p>
          )}
        </div>

        <div className="flex flex-col md:flex-row w-full  items-start justify-between gap-6 md:gap-10">
          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="presentEmp" className="text-lg font-normal">
              Present Employer <span className="text-red-500 text-xl">*</span>
            </Label>
            <Input
              id="presentEmp"
              name="presentEmp"
              value={formData.presentEmp}
              onChange={handleChange}
              placeholder="Amazon"
              className="w-full py-6 "
              readOnly={activeTab === "confirm"}
            />
            {errors.presentEmp && (
              <p className="text-red-500 text-sm">{errors.presentEmp}</p>
            )}
          </div>
          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="occupation" className="text-lg font-normal">
              Occupation <span className="text-red-500 text-xl">*</span>
            </Label>
            <Input
              id="occupation"
              name="occupation"
              value={formData.occupation}
              onChange={handleChange}
              placeholder="Admin"
              className="w-ful py-6 "
              readOnly={activeTab === "confirm"}
            />
            {errors.occupation && (
              <p className="text-red-500 text-sm">{errors.occupation}</p>
            )}
          </div>
        </div>

        <div className="flex flex-col md:flex-row w-full  items-start justify-between gap-6 md:gap-10">
          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="grossIncome" className="text-lg font-normal">
              Monthly Gross Income <span className="text-red-500 text-xl">*</span>
            </Label>
            <Input
              id="grossIncome"
              name="grossIncome"
              value={formData.grossIncome}
              onChange={handleChange}
              placeholder="Enter your monthly gross income"
              className="w-full py-6"
              readOnly={activeTab === "confirm"}
            />
            {errors.grossIncome && (
              <p className="text-red-500 text-sm">{errors.grossIncome}</p>
            )}
          </div>
          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="yearlyIncome" className="text-lg font-normal">
              Yearly Income <span className="text-red-500 text-xl">*</span>
            </Label>
            <Input
              id="yearlyIncome"
              name="yearlyIncome"
              value={formData.yearlyIncome}
              onChange={handleChange}
              placeholder="Enter your yearly income"
              className="w-full py-6"
              readOnly={activeTab === "confirm"}
            />
            {errors.yearlyIncome && (
              <p className="text-red-500 text-sm">{errors.yearlyIncome}</p>
            )}
          </div>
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

export default PersonalInfoForm;
