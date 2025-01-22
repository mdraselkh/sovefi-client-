"use client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import React, { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import axios, { AxiosResponse, AxiosError } from "axios";

const signUpBaseSchema = z.object({
  fname: z.string().nonempty("First Name is required"),
  mname: z.string(),
  lname: z.string().nonempty("Last Name is required"),
  password: z.string().min(8, "Password must be at least 8 characters long"),
  //   .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  //   .regex(/[a-z]/, "Password must contain at least one lowercase letter")
  //   .regex(/[0-9]/, "Password must contain at least one number")
  //   .regex(
  //     /[@$!%*?&#]/,
  //     "Password must contain at least one special character (@$!%*?&#)"
  //   ),
  confirmPass: z.string().nonempty("Password should be same"),
  email: z.string().nonempty("Email is required").email("Invalid email format"),
  gender: z.string().nonempty("Gender is required"),
});
const signUpFormSchema = signUpBaseSchema.refine(
  (data) => data.password === data.confirmPass,
  {
    path: ["confirmPass"],
    message: "Passwords do not match",
  }
);

const SignUpForm = () => {
  const [formData, setFormData] = useState({
    fname: "",
    mname: "",
    lname: "",
    email: "",
    password: "",
    confirmPass: "",
    gender: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

 const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
  
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  
    const fieldSchema = z.object({
      [name]: signUpBaseSchema.shape[name as keyof typeof signUpBaseSchema.shape],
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
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    const fieldSchema = z.object({
      [name]: signUpBaseSchema.shape[name as keyof typeof signUpBaseSchema.shape],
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

    const result = signUpFormSchema.safeParse(formData);

    if (!result.success) {
      const validationErrors: Record<string, string> = {};
      result.error.errors.forEach((error) => {
        const key = error.path[0] as keyof typeof formData;
        if (key) {
          validationErrors[key] = error.message;
        }
      });
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    console.log(formData);
    axios
    .post("http://localhost:5000/auth/register", formData)
    .then((response: AxiosResponse) => {
      console.log("Response:", response.data);
      toast.success("Sign Up Form submitted successfully!");
      handleReset();
    })
    .catch((error: AxiosError) => {
      console.error("Error:", error.response?.data || error.message);
      // toast.error(
      //   error.response?.data?.message || "An error occurred. Please try again."
      // );
    });

    handleReset();
  };

  const handleReset = () => {
    setFormData({
      fname: "",
      mname: "",
      lname: "",
      email: "",
      password: "",
      confirmPass: "",
      gender: "",
    });
  };

  return (
    <div className="w-full">
      <form
        className="flex flex-col items-start gap-6 w-full"
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col md:flex-row w-full  items-start justify-between gap-5">
          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="fname" className="text-lg font-normal">
              First Name <span className="text-red-500 text-xl">*</span>
            </Label>
            <Input
              id="fname"
              name="fname"
              value={formData.fname}
              onChange={handleChange}
              placeholder="Enter Your First Name"
              className="w-full py-6"
            />
            {errors.fname && (
              <p className="text-red-500 text-sm">{errors.fname}</p>
            )}
          </div>

          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="mname" className="text-lg font-normal">
              Middle Name
            </Label>
            <Input
              id="mname"
              name="mname"
              value={formData.mname}
              onChange={handleChange}
              placeholder="Enter Your Middle Name"
              className="w-full  py-6 "
            />
            {/* {errors.mname && (
              <p className="text-red-500 text-sm">{errors.mname}</p>
            )} */}
          </div>

          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="lname" className="text-lg font-normal">
              Last Name <span className="text-red-500 text-xl">*</span>
            </Label>
            <Input
              id="lname"
              name="lname"
              value={formData.lname}
              onChange={handleChange}
              placeholder="Enter Your Last Name"
              className="w-full  py-6 "
            />
            {errors.lname && (
              <p className="text-red-500 text-sm">{errors.lname}</p>
            )}
          </div>
        </div>
        <div className="w-full flex flex-col items-start gap-1">
          <Label htmlFor="email" className="text-lg font-normal">
            Email <span className="text-red-500 text-xl">*</span>
          </Label>
          <Input
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter Your Email"
            className="w-full  py-6"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email}</p>
          )}
        </div>
        <div className="flex flex-col md:flex-row w-full  items-start justify-between gap-5">
          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="password" className="text-lg font-normal">
              Create Password <span className="text-red-500 text-xl">*</span>
            </Label>
            <Input
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a Password"
              className="w-full  py-6"
            />
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password}</p>
            )}
          </div>
          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="confirmPass" className="text-lg font-normal">
              Confirm Password <span className="text-red-500 text-xl">*</span>
            </Label>
            <Input
              id="confirmPass"
              name="confirmPass"
              value={formData.confirmPass}
              onChange={handleChange}
              placeholder="Retype Your Password"
              className="w-full  py-6"
            />
            {errors.confirmPass && (
              <p className="text-red-500 text-sm">{errors.confirmPass}</p>
            )}
          </div>
        </div>
        <div className="w-full flex flex-col items-start gap-1">
          <Label htmlFor="gender" className="text-lg  font-normal">
            Select Your Gender <span className="text-red-500 text-xl">*</span>
          </Label>
          
          <Select
            name="gender"
            value={formData.gender}
            onValueChange={(value) => handleSelectChange("gender", value)}
          >
            <SelectTrigger className="w-full py-6">
              <SelectValue placeholder="Select Here" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
         
          {errors.gender && (
            <p className="text-red-500 text-sm">{errors.gender}</p>
          )}
        </div>
        <div className="w-full">
          <button
            type="submit"
            className="rounded-md bg-[#2563EB] text-center py-[8px] w-full text-xl text-white font-semibold"
          >
            Sign Up
          </button>
        </div>
      </form>
    </div>
  );
};

export default SignUpForm;
