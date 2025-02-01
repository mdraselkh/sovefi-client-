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
import { AxiosResponse, AxiosError } from "axios";
import axiosInstance from "@/lib/axiosInstance";
import { EyeIcon, EyeOffIcon } from "lucide-react";

interface ModalProps {
  onClose: () => void;
  userUpdate: ()=>void;
}

const signUpBaseSchema = z.object({
  fname: z.string().nonempty("First Name is required"),
  mname: z.string(),
  lname: z.string().nonempty("Last Name is required"),
  password: z.string().min(8, "Password must be at least 8 characters long"),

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

const AddUserModal: React.FC<ModalProps> = ({ onClose,userUpdate }) => {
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
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    const fieldSchema = z.object({
      [name]:
        signUpBaseSchema.shape[name as keyof typeof signUpBaseSchema.shape],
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
      [name]:
        signUpBaseSchema.shape[name as keyof typeof signUpBaseSchema.shape],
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
    setIsLoading(true);

    const formattedData = {
      fullName: formData.mname
        ? `${formData.fname} ${formData.mname} ${formData.lname}`.trim()
        : `${formData.fname} ${formData.lname}`.trim(),
      email: formData.email,
      password: formData.password,
      gender: formData.gender,
    };
    console.log(formattedData);

    axiosInstance
      .post("/auth/register", formattedData)
      .then((response: AxiosResponse) => {
        console.log("Response:", response.data);
        toast.success("Sign Up Form submitted successfully!");
        userUpdate();
        onClose();
        handleReset();
      })
      .catch((error: AxiosError) => {
        console.error("Error:", error.response?.data || error.message);
        toast.error(error.message || "Something went wrong");
      })
      .finally(() => {
        setIsLoading(false);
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
    <div className="w-full flex items-center justify-center p-8">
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
        <div className="flex flex-col md:flex-row w-full items-start justify-between gap-5">
          {/* Create Password Field */}
          <div className="w-full flex flex-col items-start gap-1 relative">
            <label htmlFor="password" className="text-lg font-normal">
              Create Password <span className="text-red-500 text-xl">*</span>
            </label>
            <div className="w-full relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a Password"
                className="w-full py-[14px] px-4 pr-12 border rounded text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-1/2 right-4 transform -translate-y-1/2 text-gray-500"
              >
                {showPassword ? (
                  <EyeIcon className="w-6 h-6" />
                ) : (
                  <EyeOffIcon className="w-6 h-6" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password}</p>
            )}
          </div>

          {/* Confirm Password Field */}
          <div className="w-full flex flex-col items-start gap-1 relative">
            <label htmlFor="confirmPass" className="text-lg font-normal">
              Confirm Password <span className="text-red-500 text-xl">*</span>
            </label>
            <div className="w-full relative">
              <input
                id="confirmPass"
                name="confirmPass"
                type={showConfirmPassword ? "text" : "password"}
                value={formData.confirmPass}
                onChange={handleChange}
                placeholder="Retype Your Password"
                className="w-full py-[14px] px-4 pr-12 border rounded text-sm"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute top-1/2 right-4 transform -translate-y-1/2 text-gray-500"
              >
                {showConfirmPassword ? (
                  <EyeIcon className="w-6 h-6" />
                ) : (
                  <EyeOffIcon className="w-6 h-6" />
                )}
              </button>
            </div>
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
                <SelectItem value="Male">Male</SelectItem>
                <SelectItem value="Female">Female</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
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
            className={`rounded-md bg-[#2563EB] text-center py-[8px] w-full text-xl text-white font-semibold ${isLoading ? "bg-[#4e78d3]" : "bg-[#2563EB]"}`}
            disabled={isLoading}
          >
            {isLoading ? "Submitting..." : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddUserModal;
