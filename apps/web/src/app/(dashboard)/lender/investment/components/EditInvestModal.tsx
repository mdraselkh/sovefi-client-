import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import axiosInstance from "@/lib/axiosInstance";
import { AxiosError, AxiosResponse } from "axios";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

interface ApprovedData {
  id: number;
  fullName: string;
  streetAddress: string;
  phone: string;
  email: string;
  status: string;
  city: string;
  updatedAt?: string;
  createdAt?: string;
  price?: number;
  state?: string;
  zipCode?: number;
  planName?: string;
}

interface EditInvestModalProps {
  invest: ApprovedData;
  onClose: () => void;
}

const lendingFormSchema = z.object({
  fullName: z.string().nonempty("Full Name is required"),

  email: z.string().nonempty("Email is required").email("Invalid email format"),
  phone: z
    .string()
    .nonempty("Phone is required")
    .regex(/^[+0-9]{1}[0-9\-]{9,14}$/, "Invalid phone number"),

  streetAddress: z.string().nonempty("Street Address is required"),

  city: z.string().nonempty("City is required"),
  state: z.string().nonempty("State is required"),
  zipCode: z
    .number()
    .nonnegative("ZIP Code is required")
    .int("ZIP Code should be an integer")
    .positive("ZIP Code should be a valid number"),
});

const EditInvestModal = ({ invest, onClose }: EditInvestModalProps) => {
  console.log(invest);
  const [formData, setFormData] = useState(invest);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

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
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      streetAddress: formData.streetAddress,
      city: formData.city,
      state: formData.state,
      zipCode: formData.zipCode,
      planName:invest.planName,
      price:invest.price,
    };
    console.log(formattedData);
    setLoading(true);

    axiosInstance
      .put(`/invester/${formData.id}`, formattedData)
      .then((response: AxiosResponse) => {
        console.log("Response:", response.data);
        toast.success("Lending Coummunity Form updated successfully!");
        onClose();

      })
      .catch((error: AxiosError) => {
        console.error("Error:", error.response?.data || error.message);
        toast.error(error.message || "Something went wrong");
      })
      .finally(() => {
        setLoading(false);
      });
  };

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

  return (
    <div className="space-y-4 px-5">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center gap-8"
      >
        <div className="w-full flex flex-col gap-6">
          <div className="w-full flex flex-col items-start gap-1">
            <Label htmlFor="fullName" className="text-lg font-normal">
              Full Name <span className="text-red-500 text-xl">*</span>
            </Label>
            <Input
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="First Name"
              className="w-full py-6"
            />
            {errors.fullName && (
              <p className="text-red-500 text-sm">{errors.fullName}</p>
            )}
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

export default EditInvestModal;
