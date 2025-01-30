import React from "react";

// Define a type for the plan
interface Plan {
  name: string;
  price: number;
  description?: string;
}

// Props type for ChangePlanModal
interface ChangePlanModalProps {
  selectedPlan: Plan;
  setSelectedPlan: (plan: Plan) => void;
  onClose: () => void;
}

// List of available plans
const plans: Plan[] = [
  {
    name: "Basic",
    description:
      "Select the perfect plan for your needs and start growing with us today.",
    price: 20,
  },
  {
    name: "Silver",
    description:
      "Select the perfect plan for your needs and start growing with us today.",
    price: 40,
  },
  {
    name: "Gold",
    description:
      "Select the perfect plan for your needs and start growing with us today.",
    price: 60,
  },
  {
    name: "Diamond",
    description:
      "Select the perfect plan for your needs and start growing with us today.",
    price: 80,
  },
  {
    name: "Platinum",
    description:
      "Select the perfect plan for your needs and start growing with us today.",
    price: 100,
  },
];

const ChangePlanModal: React.FC<ChangePlanModalProps> = ({
  selectedPlan,
  setSelectedPlan,
  onClose,
}) => {
  return (
    <div className="p-4">
      <h2 className=" text-center w-full  text-[#FF1C74] text-2xl font-semibold">
        Time Left: 27 Days
      </h2>

      <div className={`mt-6 flex items-center justify-center flex-wrap px-5  gap-10 `}>
        {plans.map((plan, index) => (
          <div
            key={index}
            className={` ${selectedPlan.name === plan.name ? "py-0 px-0   justify-start gap-12" : "px-6 py-12  justify-between"}  w-[350px] h-[410px] border shadow-sm flex flex-col items-center  rounded-md`}
          >
            {selectedPlan.name === plan.name && (
              <div className="w-full text-white rounded-t-md py-1 flex items-center justify-center bg-bg-secondary">
                Current Plan
              </div>
            )}
            <div className="flex flex-col items-center justify-center gap-2">
              <h3 className="text-2xl font-semibold">{plan.name}</h3>
              <p className="text-gray-800 text-center px-5">${plan.description}</p>
            </div>

            <div>
              <p className="text-3xl font-bold">${plan.price}K</p>
            </div>

            <button
              className="mt-3  py-2 rounded-lg border px-4  hover:border hover:text-white hover:bg-blue-700"
              onClick={() => {
                setSelectedPlan(plan);
                onClose();
              }}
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
