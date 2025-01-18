import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

import Image from "next/image";
import React from "react";

const DownLoadAppForm = () => {
  return (
    <div className="py-8">
      <div className="flex flex-col items-center gap-2">
        <div className="flex items-start w-[150px] md:w-[320px] md:h-[112px]">
          <Image
            src="/sovefi.png"
            alt="Sovefi Logo"
            width={140}
            height={40}
            className="object-contain w-full h-full"
            priority
          />
        </div>
        <h1 className="text-black font-bold text-4xl">Application Form</h1>
      </div>
      <div className="w-full">
        <h1 className="text-2xl font-semibold mt-5 ">Loan Information</h1>
        <form className="mt-3 flex flex-col items-center w-full justify-between gap-6">
          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="applicationType" className="text-lg  font-normal">
              Application Type
            </Label>
            <Input
              id="applicationType"
              name="applicationType"
              className="w-full py-6 "
            />
          </div>
          <div className="flex flex-col md:flex-row w-full  items-center justify-between gap-6  md:gap-10">
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="loanAmount" className="text-lg  font-normal">
                Loan Amount
              </Label>
              <Input
                id="loan-amount"
                name="loanAmount"
                className="w-full py-6 "
              />
            </div>

            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="loanTerm" className="text-lg  font-normal">
                Loan Term
              </Label>
              <Input id="loanTerm" name="loanTerm" className="w-full py-6 " />
            </div>
          </div>
          <div className="flex flex-col md:flex-row w-full  items-center justify-between gap-6 md:gap-10">
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="rateType" className="text-lg font-normal">
                Preferred Interest Rate Type
              </Label>
              <Input id="rateType" name="rateType" className="w-full  py-6 " />
            </div>
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="loanPurpose" className="text-lg  font-normal">
                Primary Loan Purpose
              </Label>
              <Input
                id="loanPurpose"
                name="loanPurpose"
                className="w-full  py-6 "
              />
            </div>
          </div>

          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="source" className="text-lg  font-normal">
              How Did You Hear About Us?
            </Label>
            <Input id="source" name="source" className="w-full  py-6 " />
          </div>

          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="paymentMethod" className="text-lg  font-normal">
              Payment Method
            </Label>
            <RadioGroup
              name="paymentMethod"
              className="py-3  w-full flex items-start gap-10 sm:gap-16"
            >
              <div className="flex items-center space-x-5">
                <RadioGroupItem value="autopay" id="autopay" />
                <Label htmlFor="autopay">AutoPay</Label>
              </div>
              <div className="flex items-center space-x-5">
                <RadioGroupItem value="invoice" id="invoice" />
                <Label htmlFor="invoice">Invoice</Label>
              </div>
            </RadioGroup>
          </div>
        </form>
      </div>
      <div className="w-full">
        <h1 className="text-2xl font-semibold mt-5 ">Personal Information</h1>

        <form className=" mt-3 flex flex-col  items-center w-full justify-between gap-6">
          <div className="flex flex-col md:flex-row w-full  items-center justify-between gap-6 md:gap-10">
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="fname" className="text-lg font-normal">
                Full Name
              </Label>
              <Input id="fname" name="fname" className="w-full py-6" />
            </div>

            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="dob" className="text-lg font-normal">
                Date of Birth
              </Label>
              <Input id="dob" name="dob" className="w-full  py-6 " />
            </div>
          </div>

          <div className="flex flex-col md:flex-row w-full  items-center justify-between gap-6 md:gap-10">
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="email" className="text-lg font-normal">
                E-mail
              </Label>
              <Input id="email" name="email" className="w-full  py-6" />
            </div>
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="phone" className="text-lg font-normal">
                Phone
              </Label>
              <Input id="phone" name="phone" className="w-full py-6 " />
            </div>
          </div>

          <div className="w-full">
            <Label htmlFor="maritalStatus" className="text-lg  font-normal">
              Marital Status
            </Label>

            <RadioGroup
              name="maritalStatus"
              className="py-3  w-full flex flex-col items-start sm:flex-row sm:items-center justify-between"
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
              Address
            </Label>
            <Input
              id="address"
              name="address"
              placeholder=""
              className="w-full  py-6"
            />
          </div>

          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="streetAddress" className="text-lg font-normal">
              Street Address
            </Label>
            <Input
              id="streetAddress"
              name="streetAddress"
              className="w-full  py-6"
            />
          </div>

          <div className="flex flex-col md:flex-row w-full  items-center justify-between gap-6 md:gap-10">
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="city" className="text-lg font-normal">
                City
              </Label>
              <Input id="city" name="city" className="w-full py-6 " />
            </div>
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="zipCode" className="text-lg font-normal">
                ZIP Code
              </Label>
              <Input id="zipCode" name="zipCode" className="w-full  py-6 " />
            </div>
          </div>

          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="livingYear" className="text-lg font-normal">
              How long have you lived in your given address?
            </Label>
            <Input id="livingYear" name="livingYear" className="w-full  py-6" />
          </div>

          <div className="flex flex-col md:flex-row w-full  items-center justify-between gap-6 md:gap-10">
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="presentEmp" className="text-lg font-normal">
                Present Employer
              </Label>
              <Input
                id="presentEmp"
                name="presentEmp"
                className="w-full py-6 "
              />
            </div>
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="occupation" className="text-lg font-normal">
                Occupation
              </Label>
              <Input
                id="occupation"
                name="occupation"
                className="w-ful py-6 "
              />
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
                className="w-full py-6"
              />
            </div>
            <div className="w-full flex flex-col items-start gap-1">
              <Label htmlFor="yearlyIncome" className="text-lg font-normal">
                Yearly Income
              </Label>
              <Input
                id="yearlyIncome"
                name="yearlyIncome"
                className="w-full py-6"
              />
            </div>
          </div>
        </form>
      </div>
      <div className="w-full">
        <h1 className="text-2xl font-semibold mt-5 ">Security Information</h1>

        <form className="mt-3 flex flex-col items-center w-full justify-between gap-6">
          <div className="w-full">
            <Label htmlFor="collateralType" className="text-lg  font-normal">
              Collateral Type (If Any)
            </Label>

            <RadioGroup
              name="collateralType"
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
              className="w-full py-6"
            />
          </div>
          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="estimatedValue" className="text-lg font-normal">
              Estimated Value of Collateral
            </Label>
            <Input
              id="estimatedValue"
              name="estimatedValue"
              className="w-full py-6"
            />
          </div>
          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="guarantorName" className="text-lg font-normal">
              Guarantor&apos;s Full Name
            </Label>
            <Input
              id="guarantorName"
              name="guarantorName"
              className="w-full py-6"
            />
          </div>
          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="contactInfo" className="text-lg font-normal">
              Guarantor&apos;s Contact Information
            </Label>
            <Input
              id="contactInfo"
              name="contactInfo"
              className="w-full py-6"
            />
          </div>
          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="guarantorRel" className="text-lg font-normal">
              Guarantor&apos;s Relationship to Applicant
            </Label>
            <Input
              id="guarantorRel"
              name="guarantorRel"
              className="w-full py-6"
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default DownLoadAppForm;
