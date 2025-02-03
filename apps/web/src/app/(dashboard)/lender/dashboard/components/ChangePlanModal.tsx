import axiosInstance from "@/lib/axiosInstance";
import React, { Dispatch, SetStateAction } from "react";
import { toast } from "sonner";

// Define a type for the plan
interface Plan {
  id: number;
  name: string;
  price: number;
  description?: string;
}

// Props type for ChangePlanModal
interface ChangePlanModalProps {
  selectedPlan: Plan;
  setSelectedPlan: (plan: Plan) => void;
  onClose: () => void;
  setPlanStatus: Dispatch<SetStateAction<string>>;
}

// List of available plans
const plans: Plan[] = [
  {
    id: 1,
    name: "Basic Plan",
    description:
      "Select the perfect plan for your needs and start growing with us today.",
    price: 20,
  },
  {
    id: 2,
    name: "Silver Plan",
    description:
      "Select the perfect plan for your needs and start growing with us today.",
    price: 40,
  },
  {
    id: 3,

    name: "Gold Plan",
    description:
      "Select the perfect plan for your needs and start growing with us today.",
    price: 60,
  },
  {
    id: 4,

    name: "Diamond Plan",
    description:
      "Select the perfect plan for your needs and start growing with us today.",
    price: 80,
  },
  {
    id: 5,

    name: "Platinum Plan",
    description:
      "Select the perfect plan for your needs and start growing with us today.",
    price: 100,
  },
];

const ChangePlanModal: React.FC<ChangePlanModalProps> = ({
  selectedPlan,
  setSelectedPlan,
  onClose,
  setPlanStatus,
}) => {
  console.log(selectedPlan);

  const handlePlanChange = (plan: Plan) => {
    console.log(plan);
    axiosInstance
      .put(`/invester/${selectedPlan.id}`, {
        planName: plan.name,
        price: plan.price,
      })
      .then((response) => {
        if (response.status === 200) {
          console.log("Plan updated successfully:", response.data);
          toast.success("Plan updated successfully");
          setSelectedPlan(plan);
          setPlanStatus("Pending");

          onClose();
        }
      })
      .catch((error) => {
        console.error("Error updating plan:", error);
      });
  };

  return (
    <div className="p-4">
      {/* <h2 className=" text-center w-full  text-[#FF1C74] text-2xl font-semibold">
        Time Left: 27 Days
      </h2> */}

      <div
        className={`mt-6 flex items-center justify-center flex-wrap px-5  gap-10 `}
      >
        {plans.map((plan, index) => (
          <div
            key={index}
            className={` ${selectedPlan.name === plan.name ? "py-0 px-0   justify-start gap-12" : "px-6 py-12  justify-between"}  w-[350px] h-[410px] border-2 shadow-sm flex flex-col items-center  rounded-md`}
          >
            {selectedPlan.name === plan.name && (
              <div className="w-full text-white rounded-t-md py-1 flex items-center justify-center bg-bg-secondary">
                Current Plan
              </div>
            )}
            <div className="flex flex-col items-center justify-center gap-2">
              <h3 className="text-2xl font-semibold">{plan.name}</h3>
              <p className="text-gray-800 text-center px-5">
                {plan.description}
              </p>
            </div>

            <div>
              <p className="text-3xl font-bold">${plan.price}K</p>
            </div>

            <button
              className="mt-3  py-2 rounded-lg border px-4  hover:border hover:text-white hover:bg-blue-700"
              onClick={() => handlePlanChange(plan)}
            >
              Get Started
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChangePlanModal;
