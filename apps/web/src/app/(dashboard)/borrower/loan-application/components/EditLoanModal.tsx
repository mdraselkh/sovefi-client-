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
import axiosInstance from "@/lib/axiosInstance";
import { LoanDetails } from "@/types/planType";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

interface EditLoanModalProps {
  loan: LoanDetails;
  onClose: () => void;
}

const loanInfoSchema = z.object({
  applicationType: z.string().nonempty("Application type is required"),
  purpose: z.string().nonempty("Loan purpose is required"),
  hearAboutUs: z.string().nonempty("Source is required"),
  paymentMethod: z.string().nonempty("Payment method is required"),
  interest: z.string().nonempty("Preferred Interest Rate Type is required"),
  amount: z
    .string()
    .nonempty("Loan amount is required")
    .refine((value) => !isNaN(Number(value)), "Loan amount must be a number"),
  term: z.string().nonempty("Loan term is required"),
  fullName: z.string().nonempty("Full Name is required"),
  dateOfBirth: z
    .string()
    .nonempty("Date of Birth is required")
    .refine(
      (val) => /^(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])\/\d{4}$/.test(val),
      "Date must be in MM/DD/YYYY format with valid month (01-12)"
    )
    .refine((val) => {
      const [month, day, year] = val.split("/").map(Number);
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
    }, "Date of birth cannot be in the future"),
  email: z.string().nonempty("Email is required").email("Invalid email format"),
  phone: z
    .string()
    .nonempty("Phone is required")
    .regex(/^[+0-9]{1}[0-9\-]{9,14}$/, "Invalid phone number"),
  maritalStatus: z.string().nonempty("Marital Status is required"),
  address: z.string().nonempty("Address is required"),
  streetAddress: z.string().nonempty("Street Address is required"),
  city: z.string().nonempty("City is required"),
  zipCode: z
    .string()
    .nonempty("ZIP Code is required")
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
  collateralType: z.string().nonempty("Collateral Type is required"),
  collateralDescription: z.string().nonempty("Collateral Description is required"),
  estimatedValue: z
    .string()
    .nonempty("Estimated Value of Collateral is required")
    .regex(/^\d+$/, "Estimated Value of Collateral should be a number"),
    guarantorsName: z.string().nonempty("Guarantor's Name is required"),
    guarantorsContact: z.string().nonempty("Guarantor's Contact Info is required"),
  guarantorsRelationship: z
    .string()
    .nonempty("Guarantor's Relationship to Applicant is required"),
});

const EditLoanModal = ({ loan, onClose }: EditLoanModalProps) => {
  const {
    id,
    applicationType,
    amount,
    purpose,
    term,
    hearAboutUs,
    paymentMethod,
    interest,
    personalInfo,
    securityInfo,
  } = loan;
  const {
    fullName,
    dateOfBirth,
    email,
    phone,
    address,
    city,
    streetAddress,
    maritialState,
    zipCode,
    livedInAddress,
    monthlyIncome,
    yearlyIncome,
    presentEmployer,
    occupation,
  } = personalInfo;
  const {
    collateralType,
    collateralDescription,
    guarantorsContact,
    guarantorsName,
    guarantorsRelationship,
    estimatedValue,
  } = securityInfo;

  const [formData, setFormData] = useState({
    id,
    applicationType,
    amount,
    purpose,
    term,
    hearAboutUs,
    paymentMethod,
    interest,

    fullName,
    dateOfBirth,
    email,
    phone,
    address,
    city,
    streetAddress,
    maritialState,
    zipCode,
    livedInAddress,
    monthlyIncome,
    yearlyIncome,
    presentEmployer,
    occupation,

    collateralType,
    collateralDescription,
    guarantorsContact,
    guarantorsName,
    guarantorsRelationship,
    estimatedValue,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    const submissionData = {
      applicationType: formData.applicationType,
      amount: Number(formData.amount),
      purpose: formData.purpose,
      term: formData.term,
      hearAboutUs: formData.hearAboutUs,
      paymentMethod: formData.paymentMethod,
      interest: formData.interest,

      personalInfo: {
        fullName: formData.fullName,
        email: formData.email,
        dateOfBirth: formData.dateOfBirth,
        phone: formData.phone,
        maritialState: formData.maritialState,
        address: formData.address,
        streetAddress: formData.streetAddress,
        city: formData.city,
        zipCode: Number(formData.zipCode),
        livedInAddress: formData.livedInAddress,
        presentEmployer: formData.presentEmployer,
        occupation: formData.occupation,
        monthlyIncome: Number(formData.monthlyIncome),
        yearlyIncome: Number(formData.yearlyIncome),
      },
      securityInfo: {
        collateralType: formData.collateralType,
        collateralDescription: formData.collateralDescription,
        estimatedValue: Number(formData.estimatedValue),
        guarantorsName: formData.guarantorsName,
        guarantorsContact: formData.guarantorsContact,
        guarantorsRelationship: formData.guarantorsRelationship,
      },
    };

    console.log("Updated Loan Data:", submissionData);

    setLoading(true);
    axiosInstance
      .put(`/loans/${formData.id}`, submissionData)
      .then((response) => {
        console.log("Loan Updated Successfully:", response.data);
        toast.success("Application form updated successfully");

        onClose();
      })
      .catch((error) => {
        console.error("Error updating loan:", error);

        toast.error("Failed to update loan. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleRadioChange = (name: string, value: string) => {
    setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
    const fieldSchema = z.object({
      [name]: loanInfoSchema.shape[name as keyof typeof loanInfoSchema.shape],
    });

    const result = fieldSchema.safeParse({ [name]: value });

    setErrors((prevErrors) => {
      const updatedErrors = { ...prevErrors };

      if (result.success) {
        delete updatedErrors[name];
      } else {
        updatedErrors[name] =
          result.error.errors[0]?.message || "Invalid value";
      }

      return updatedErrors;
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    const fieldSchema = z.object({
      [name]: loanInfoSchema.shape[name as keyof typeof loanInfoSchema.shape],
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
      [name]: loanInfoSchema.shape[name as keyof typeof loanInfoSchema.shape],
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

  return (
    <div className="space-y-4 px-5">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center gap-8"
      >
        <div className="w-full flex flex-col gap-3">
          <h2 className="font-semibold text-xl mb-5">Loan Information</h2>

          <div className="w-full flex flex-col items-start gap-1">
            <p className="text-lg  font-normal">
              Application Type <span className="text-red-500 text-xl">*</span>
            </p>
            <Select
              name="applicationType"
              value={formData.applicationType}
              onValueChange={(value) =>
                handleSelectChange("applicationType", value)
              }
            >
              <SelectTrigger className="w-full py-6">
                <SelectValue placeholder="Select application type" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="Individual">Individual</SelectItem>
                  <SelectItem value="Joint">Joint</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
            {errors.applicationType && (
              <p className="text-red-500 text-sm">{errors.applicationType}</p>
            )}
          </div>
          <div className="flex flex-col md:flex-row w-full  items-start justify-between gap-6  md:gap-10">
            <div className="w-full flex flex-col items-start gap-1">
              <p className="text-lg  font-normal">
                Loan Amount <span className="text-red-500 text-xl">*</span>
              </p>
              <Input
                id="amount"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="Type Here"
                className="w-full  py-6 "
              />
              {errors.amount && (
                <p className="text-red-500 text-sm">{errors.amount}</p>
              )}
            </div>

            <div className="w-full flex flex-col items-start gap-1">
              <p className="text-lg  font-normal">
                Loan Term <span className="text-red-500 text-xl">*</span>
              </p>
              <Select
                name="term"
                value={formData.term}
                onValueChange={(value) => handleSelectChange("term", value)}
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
              {errors.term && (
                <p className="text-red-500 text-sm">{errors.term}</p>
              )}
            </div>
          </div>
          <div className="flex flex-col md:flex-row w-full  items-start justify-between gap-6 md:gap-10">
            <div className="w-full flex flex-col items-start gap-1">
              <p className="text-lg font-normal">
                Preferred Interest Rate Type{" "}
                <span className="text-red-500 text-xl">*</span>
              </p>
              <Input
                id="interest"
                name="interest"
                value={formData.interest}
                onChange={handleChange}
                placeholder="Type Rate"
                className="w-full  py-6 "
              />

              {errors.interest && (
                <p className="text-red-500 text-sm">{errors.interest}</p>
              )}
            </div>
            <div className="w-full flex flex-col items-start gap-1">
              <p className="text-lg  font-normal">
                Primary Loan Purpose{" "}
                <span className="text-red-500 text-xl">*</span>
              </p>
              <Select
                name="purpose"
                value={formData.purpose}
                onValueChange={(value) => handleSelectChange("purpose", value)}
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
              {errors.purpose && (
                <p className="text-red-500 text-sm">{errors.purpose}</p>
              )}
            </div>
          </div>

          <div className="w-full flex flex-col items-start gap-1">
            <p className="text-lg  font-normal">
              How Did You Hear About Us?{" "}
              <span className="text-red-500 text-xl">*</span>
            </p>
            <Select
              name="hearAboutUs"
              value={formData.hearAboutUs}
              onValueChange={(value) =>
                handleSelectChange("hearAboutUs", value)
              }
            >
              <SelectTrigger className="w-full py-6">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="Website">Website</SelectItem>
                  <SelectItem value="Facebook">Facebook</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
            {errors.hearAboutUs && (
              <p className="text-red-500 text-sm">{errors.hearAboutUs}</p>
            )}
          </div>

          <div className="w-full flex flex-col items-start gap-1">
            <p className="text-lg  font-normal">
              Payment Method <span className="text-red-500 text-xl">*</span>
            </p>
            <RadioGroup
              name="paymentMethod"
              value={formData.paymentMethod}
              onValueChange={(value) =>
                handleRadioChange("paymentMethod", value)
              }
              className="py-3  w-full flex items-start gap-10 sm:gap-16"
            >
              <div className="flex items-center space-x-5">
                <RadioGroupItem value="Autopay" id="Autopay" />
                <Label htmlFor="autopay">AutoPay</Label>
              </div>
              <div className="flex items-center space-x-5">
                <RadioGroupItem value="Invoice" id="invoice" />
                <Label htmlFor="invoice">Invoice</Label>
              </div>
            </RadioGroup>
            {errors.paymentMethod && (
              <p className="text-red-500 text-sm">{errors.paymentMethod}</p>
            )}
          </div>
        </div>
        <div className="w-full flex flex-col gap-3">
          <h2 className="font-semibold text-xl mb-5">Personal Information</h2>
          <div className="flex flex-col md:flex-row w-full  items-start justify-between gap-6 md:gap-10">
            <div className="w-full flex flex-col items-start gap-1">
              <p className="text-lg font-normal">
                Full Name <span className="text-red-500 text-xl">*</span>
              </p>
              <Input
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full py-6"
              />
              {errors.fullName && (
                <p className="text-red-500 text-sm">{errors.fullName}</p>
              )}
            </div>

            <div className="w-full flex flex-col items-start gap-1">
              <p className="text-lg font-normal">
                Date of Birth <span className="text-red-500 text-xl">*</span>
              </p>
              <Input
                id="dateOfBirth"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                placeholder="mm/dd/yyyy"
                className="w-full  py-6 "
              />
              {errors.dateOfBirth && (
                <p className="text-red-500 text-sm">{errors.dateOfBirth}</p>
              )}
            </div>
          </div>

          <div className="flex flex-col md:flex-row w-full  items-start justify-between gap-6 md:gap-10">
            <div className="w-full flex flex-col items-start gap-1">
              <p className="text-lg font-normal">
                E-mail <span className="text-red-500 text-xl">*</span>
              </p>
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
              <p className="text-lg font-normal">
                Phone <span className="text-red-500 text-xl">*</span>
              </p>
              <Input
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                onInput={(e) => {
                  const input = e.target as HTMLInputElement;
                  input.value = input.value.replace(/[^0-9+]/g, "");
                }}
                placeholder="+013656445"
                className="w-full py-6 "
              />
              {errors.phone && (
                <p className="text-red-500 text-sm">{errors.phone}</p>
              )}
            </div>
          </div>

          <div className="w-full">
            <p className="text-lg  font-normal">
              Marital Status <span className="text-red-500 text-xl">*</span>
            </p>

            <RadioGroup
              name="maritalStatus"
              value={formData.maritialState}
              onValueChange={(value) =>
                handleRadioChange("maritalStatus", value)
              }
              className="py-3  w-full flex flex-col items-start sm:flex-row sm:items-center justify-between"
            >
              <div className="flex items-center space-x-5">
                <RadioGroupItem value="Single" id="Single" />
                <Label htmlFor="single">Single</Label>
              </div>
              <div className="flex items-center space-x-5">
                <RadioGroupItem value="Married" id="Married" />
                <Label htmlFor="married">Married</Label>
              </div>
              <div className="flex items-center space-x-5">
                <RadioGroupItem value="Other" id="Other" />
                <Label htmlFor="other">Other</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="w-full flex flex-col items-start gap-1">
            <p className="text-lg font-normal">
              Address <span className="text-red-500 text-xl">*</span>
            </p>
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
            <p className="text-lg font-normal">
              Street Address <span className="text-red-500 text-xl">*</span>
            </p>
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

          <div className="flex flex-col md:flex-row w-full  items-start justify-between gap-6 md:gap-10">
            <div className="w-full flex flex-col items-start gap-1">
              <p className="text-lg font-normal">
                City <span className="text-red-500 text-xl">*</span>
              </p>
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
              <p className="text-lg font-normal">
                ZIP Code <span className="text-red-500 text-xl">*</span>
              </p>
              <Input
                id="zipCode"
                name="zipCode"
                value={formData.zipCode}
                onChange={handleChange}
                placeholder="+12000"
                className="w-full  py-6 "
              />
              {errors.zipCode && (
                <p className="text-red-500 text-sm">{errors.zipCode}</p>
              )}
            </div>
          </div>

          <div className="w-full flex flex-col items-start gap-1">
            <p className="text-lg font-normal">
              How long have you lived in your given address?{" "}
              <span className="text-red-500 text-xl">*</span>
            </p>
            <Input
              id="livingYear"
              name="livingYear"
              value={formData.livedInAddress}
              onChange={handleChange}
              placeholder=""
              className="w-full  py-6"
            />
            {errors.livingYear && (
              <p className="text-red-500 text-sm">{errors.livingYear}</p>
            )}
          </div>

          <div className="flex flex-col md:flex-row w-full  items-start justify-between gap-6 md:gap-10">
            <div className="w-full flex flex-col items-start gap-1">
              <p className="text-lg font-normal">
                Present Employer <span className="text-red-500 text-xl">*</span>
              </p>
              <Input
                id="presentEmp"
                name="presentEmp"
                value={formData.presentEmployer}
                onChange={handleChange}
                placeholder="Amazon"
                className="w-full py-6 "
              />
              {errors.presentEmp && (
                <p className="text-red-500 text-sm">{errors.presentEmp}</p>
              )}
            </div>
            <div className="w-full flex flex-col items-start gap-1">
              <p className="text-lg font-normal">
                Occupation <span className="text-red-500 text-xl">*</span>
              </p>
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

          <div className="flex flex-col md:flex-row w-full  items-start justify-between gap-6 md:gap-10">
            <div className="w-full flex flex-col items-start gap-1">
              <p className="text-lg font-normal">
                Monthly Gross Income{" "}
                <span className="text-red-500 text-xl">*</span>
              </p>
              <Input
                id="grossIncome"
                name="grossIncome"
                value={formData.monthlyIncome}
                onChange={handleChange}
                placeholder="Enter your monthly gross income"
                className="w-full py-6"
              />
              {errors.grossIncome && (
                <p className="text-red-500 text-sm">{errors.grossIncome}</p>
              )}
            </div>
            <div className="w-full flex flex-col items-start gap-1">
              <p className="text-lg font-normal">
                Yearly Income <span className="text-red-500 text-xl">*</span>
              </p>
              <Input
                id="yearlyIncome"
                name="yearlyIncome"
                value={formData.yearlyIncome}
                onChange={handleChange}
                placeholder="Enter your yearly income"
                className="w-full py-6"
              />
              {errors.yearlyIncome && (
                <p className="text-red-500 text-sm">{errors.yearlyIncome}</p>
              )}
            </div>
          </div>
        </div>

        <div className="w-full flex flex-col gap-3">
          <h2 className="font-semibold text-xl mb-5">Security Information</h2>
          <div className="w-full">
            <p className="text-lg  font-normal">
              Collateral Type (If Any){" "}
              <span className="text-red-500 text-xl">*</span>
            </p>

            <RadioGroup
              name="collateralType"
              value={formData.collateralType}
              onValueChange={(value) =>
                handleRadioChange("collateralType", value)
              }
              className="py-3 w-full flex flex-col items-start sm:flex-row  sm:items-center justify-between font-normal"
            >
              <div className="flex items-center space-x-5">
                <RadioGroupItem value="Property" id="Property" />
                <Label htmlFor="property">Property</Label>
              </div>
              <div className="flex items-center space-x-5">
                <RadioGroupItem value="Vehicle" id="Vehicle" />
                <Label htmlFor="vehicle">Vehicle</Label>
              </div>
              <div className="flex items-center space-x-5">
                <RadioGroupItem
                  value="SavingsInvestment"
                  id="SavingsInvestment"
                />
                <Label htmlFor="savings">Savings/Investment</Label>
              </div>
              <div className="flex items-center space-x-5">
                <RadioGroupItem value="Other" id="Other" />
                <Label htmlFor="other">Other</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="w-full flex flex-col items-start gap-1">
            <p className="text-lg font-normal">
              Collateral Description{" "}
              <span className="text-red-500 text-xl">*</span>
            </p>
            <Input
              id="collateralDescription"
              name="collateralDescription"
              value={formData.collateralDescription}
              onChange={handleChange}
              placeholder="Includes details like make model,registration, or account number if applicable. "
              className="w-full py-6"
            />
            {errors.collateralDescription && (
              <p className="text-red-500 text-sm">{errors.collateralDescription}</p>
            )}
          </div>
          <div className="w-full flex flex-col items-start gap-1">
            <p className="text-lg font-normal">
              Estimated Value of Collateral{" "}
              <span className="text-red-500 text-xl">*</span>
            </p>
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
            <p className="text-lg font-normal">
              Guarantor&apos;s Full Name{" "}
              <span className="text-red-500 text-xl">*</span>
            </p>
            <Input
              id="guarantorsName"
              name="guarantorsName"
              value={formData.guarantorsName}
              onChange={handleChange}
              placeholder=""
              className="w-full py-6"
            />
            {errors.guarantorsName && (
              <p className="text-red-500 text-sm">{errors.guarantorsName}</p>
            )}
          </div>
          <div className="w-full flex flex-col items-start gap-1">
            <p className="text-lg font-normal">
              Guarantor&apos;s Contact Information{" "}
              <span className="text-red-500 text-xl">*</span>
            </p>
            <Input
              id="guarantorsContact"
              name="guarantorsContact"
              value={formData.guarantorsContact}
              onChange={handleChange}
              placeholder=""
              className="w-full py-6"
            />
            {errors.guarantorsContact && (
              <p className="text-red-500 text-sm">{errors.guarantorsContact}</p>
            )}
          </div>
          <div className="w-full flex flex-col items-start gap-1">
            <p className="text-lg font-normal">
              Guarantor&apos;s Relationship to Applicant{" "}
              <span className="text-red-500 text-xl">*</span>
            </p>
            <Input
              id="guarantorsRelationship"
              name="guarantorsRelationship"
              value={formData.guarantorsRelationship}
              onChange={handleChange}
              placeholder=""
              className="w-full py-6"
            />
            {errors.guarantorsRelationship && (
              <p className="text-red-500 text-sm">{errors.guarantorsRelationship}</p>
            )}
          </div>
        </div>

        <div className="flex w-full justify-end gap-4">
          <button
            type="button"
            onClick={onClose}
            className="bg-gray-500 text-white px-4 py-2 rounded"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded"
            disabled={loading}
          >
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditLoanModal;
