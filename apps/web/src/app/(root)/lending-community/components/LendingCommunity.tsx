"use client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import axiosInstance from "@/lib/axiosInstance";
import { RootState } from "@/redux/store";
import { AxiosError, AxiosResponse } from "axios";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "sonner";
import { z } from "zod";

const lendingFormSchema = z.object({
  fname: z.string().nonempty("First Name is required"),
  mname: z.string().optional(),
  lname: z.string().nonempty("Last Name is required"),

  email: z.string().nonempty("Email is required").email("Invalid email format"),
  phone: z
    .string()
    .nonempty("Phone is required")
    .regex(/^[+0-9]{1}[0-9\-]{9,14}$/, "Invalid phone number"),

  streetAddress: z.string().nonempty("Street Address is required"),

  city: z.string().nonempty("City is required"),
  state: z.string().nonempty("State is required"),
  zipCode: z
    .string()
    .nonempty("ZIP Code is required")
    .regex(/^\d+$/, "ZIP Code should be a number"),
});

const LendingCommunity = () => {
  const [formData, setFormData] = useState({
    fname: "",
    mname: "",
    lname: "",
    email: "",
    phone: "",
    streetAddress: "",
    city: "",
    state: "",
    zipCode: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const pathname = usePathname();

  const planName = searchParams.get("planName");
  const price = searchParams.get("price");

  console.log(planName, price);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    const fieldSchema = z.object({
      [name]:
        lendingFormSchema.shape[name as keyof typeof lendingFormSchema.shape],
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

  const isAuthenticated = useSelector(
    (state: RootState) => state.user.isAuthenticated
  );
  const router = useRouter();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isAuthenticated) {
      toast.error("You must be logged in to submit the form.");
      router.push(`/sign-in?redirect=${pathname}`);
      return;
    }

    const result = lendingFormSchema.safeParse(formData);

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

    setErrors({});

    const formattedData = {
      fullName: formData.mname
        ? `${formData.fname} ${formData.mname} ${formData.lname}`.trim()
        : `${formData.fname} ${formData.lname}`.trim(),
      email: formData.email,
      phone: formData.phone,
      streetAddress: formData.streetAddress,
      city: formData.city,
      state: formData.state,
      zipCode: Number(formData.zipCode),
      planName,
      price: Number(price),
    };
    console.log(formattedData);
    setIsLoading(true);

    if (planName && price) {
      axiosInstance
        .post("/invester", formattedData)
        .then((response: AxiosResponse) => {
          console.log("Response:", response.data);
          toast.success("Lending Coummunity Form submitted successfully!");
          handleReset();
        })
        .catch((error: AxiosError) => {
          console.error("Error:", error.response?.data || error.message);
          toast.error(error.message || "Something went wrong");
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      toast.error("Please select a plan and price");
      router.push("/sovefi-invest");
    }
  };

  const handleReset = () => {
    setFormData({
      fname: "",
      mname: "",
      lname: "",
      email: "",
      phone: "",
      streetAddress: "",
      city: "",
      state: "",
      zipCode: "",
    });
  };

  return (
    <div className=" mt-[78px] md:mt-[104px]">
      <div className="flex flex-col items-center justify-center md:flex-row w-full">
        <div className="w-full md:w-1/2 flex items-center justify-center bg-[#2563EB] h-[200px] md:h-[600px]">
          <h1 className="px-5 sm:px-0 text-center text-white font-bold text-3xl sm:text-4xl md:text-5xl">
            Join Our Lending Community
          </h1>
        </div>
        <div className="w-full md:w-1/2 h-[300px] md:h-[600px]">
          <Image
            src="/lendingBanner.jpg"
            alt="lending banner"
            width={500}
            height={500}
            className="object-cover w-full h-full"
          />
        </div>
      </div>
      <div className="container mx-auto py-14  px-5 sm:px-0">
        <div className="flex flex-col items-center  md:items-start  gap-8  border rounded-lg p-8">
          <h2 className="text-[#2563EB] text-center md:text-left text-xl sm:text-2xl md:text-3xl font-semibold">
            Please fill out the form below to join our lending community
          </h2>

          {planName && price ? (
            <div className="flex flex-col items-start gap-3">
              <p className="text-xl font-medium">
                {" "}
                Selected Plan Name:{" "}
                <span className="text-lg font-semibold">{planName}</span>
              </p>
              <p className="text-xl font-medium">
                Selected Plan Price:{" "}
                <span className="text-lg font-semibold">{price}K</span>
              </p>
            </div>
          ) : (
            <div className=" bg-white shadow-lg border border-gray-100 p-5 w-full flex items-start gap-5">
              <Image src="/noteImg.png" alt="image" width={50} height={50} />
              <div className="flex flex-col items-start gap-3">
                <h3 className="text-text-blue text-2xl font-semibold">Note:</h3>
                <p className="text-lg">Please select a plan to proceed</p>
              </div>
            </div>
          )}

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
                  placeholder="First Name"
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
                  placeholder="Middle Name"
                  className="w-full  py-6 "
                />
                {errors.mname && (
                  <p className="text-red-500 text-sm">{errors.mname}</p>
                )}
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
                  placeholder="Last Name"
                  className="w-full  py-6 "
                />
                {errors.lname && (
                  <p className="text-red-500 text-sm">{errors.lname}</p>
                )}
              </div>
            </div>
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="phone" className="text-lg font-normal">
                Phone Number <span className="text-red-500 text-xl">*</span>
              </Label>
              <Input
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                onInput={(e) => {
                  const input = e.target as HTMLInputElement;
                  input.value = input.value.replace(/[^0-9+]/g, "");
                }}
                placeholder="Phone Number"
                className="w-full py-6 "
              />
              {errors.phone && (
                <p className="text-red-500 text-sm">{errors.phone}</p>
              )}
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
                placeholder="Email"
                className="w-full  py-6"
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email}</p>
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
                placeholder="Street Address"
                className="w-full  py-6"
              />
              {errors.streetAddress && (
                <p className="text-red-500 text-sm">{errors.streetAddress}</p>
              )}
            </div>
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="city" className="text-lg font-normal">
                City <span className="text-red-500 text-xl">*</span>
              </Label>
              <Input
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="City"
                className="w-full py-6 "
              />
              {errors.city && (
                <p className="text-red-500 text-sm">{errors.city}</p>
              )}
            </div>
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="state" className="text-lg font-normal">
                State <span className="text-red-500 text-xl">*</span>
              </Label>
              <Input
                id="state"
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="State"
                className="w-full  py-6 "
              />
              {errors.state && (
                <p className="text-red-500 text-sm">{errors.state}</p>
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
                placeholder=" ZIP Code"
                className="w-full  py-6 "
              />
              {errors.zipCode && (
                <p className="text-red-500 text-sm">{errors.zipCode}</p>
              )}
            </div>

            <div className="w-full">
              <button
                type="submit"
                className={`rounded-md bg-[#2563EB] text-center py-[8px] w-full text-xl text-white font-semibold ${isLoading ? "bg-[#4e78d3]" : "bg-[#2563EB]"}`}
                disabled={isLoading}
              >
                {isLoading ? "Submitting" : "Submit"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LendingCommunity;
