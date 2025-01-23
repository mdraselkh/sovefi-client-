"use client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import axiosInstance from "@/lib/axiosInstance";
import { login } from "@/redux/store/userSlice";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { z } from "zod";

const signInFormSchema = z.object({
  email: z.string().nonempty("Email is required").email("Invalid email format"),
  password: z.string().min(8, "Password must be at least 8 characters long"),
  // .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  // .regex(/[a-z]/, "Password must contain at least one lowercase letter")
  // .regex(/[0-9]/, "Password must contain at least one number")
  // .regex(
  //   /[@$!%*?&#]/,
  //   "Password must contain at least one special character (@$!%*?&#)"
  // ),
});

const SignInForm = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();
 
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    const fieldSchema = z.object({
      [name]:
        signInFormSchema.shape[name as keyof typeof signInFormSchema.shape],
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

    const result = signInFormSchema.safeParse(formData);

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
    setIsLoading(true);

    axiosInstance
      .post("/auth/login", formData)
      .then((response) => {
        console.log(response);
        if (response.status===201) {
          const accessToken = response.data.accessToken;
          const user=response.data.user;
          console.log(accessToken,user);
          if (accessToken) {
            localStorage.setItem("accessToken", accessToken);
            console.log("Accesstoken set in localstorage");
          } else {
            console.log("No accesstoken");
          }
          // localStorage.setItem("accessToken", response.data.accessToken);

          toast.success("You have successfully logged in!");
          console.log("Login successful:", response.data);
          dispatch(login(user));

          handleReset();
          router.push("/");
        } else {
          toast.error(response.data.message || "Login failed");
        }
      })
      .catch((error) => {
        console.error("Error during login:", error);
        toast.error("An error occurred. Please try again.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleReset = () => {
    setFormData({
      email: "",
      password: "",
    });
  };

  return (
    <div className="w-full">
      <form
        className="flex flex-col items-start gap-6 w-full"
        onSubmit={handleSubmit}
      >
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

        <div className="w-full flex flex-col items-start gap-1">
          <Label htmlFor="password" className="text-lg font-normal">
            Password <span className="text-red-500 text-xl">*</span>
          </Label>
          <Input
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter Your Password"
            className="w-full  py-6"
          />
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password}</p>
          )}
        </div>
        <Link href="#">
          <button className="text-[#2563EB] text-left underline">
            Forget Password
          </button>
        </Link>

        <div className="w-full">
          <button
            type="submit"
            className={`rounded-md bg-[#2563EB] text-center py-[8px] w-full text-xl text-white font-semibold ${isLoading ? 'bg-[#4e78d3]' : 'bg-[#2563EB]'} `}
            disabled={isLoading}
          >
            {isLoading ? "Loading..." : "Login"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SignInForm;
