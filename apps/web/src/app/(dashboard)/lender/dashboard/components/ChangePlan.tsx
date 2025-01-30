"use client";
import { Modal } from "@/components/ui/Modal";
import { Users } from "lucide-react";
import React, { useState } from "react";
import ChangePlanModal from "./ChangePlanModal";

const ChangePlan = () => {
  const [open, setOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState({
    name: "Basic",
    price: 20,
  });

  const handleChange = () => {
    setOpen(true);
  };

  const handleCloseModal = () => {
    setOpen(false);
  };

  return (
    <>
      <div className="p-6 w-full rounded-2xl shadow-md border bg-white">
        <h2 className="text-lg font-semibold">Current Plan</h2>
        <p className="text-gray-500 text-sm">Information about your current plan</p>
        <p className="text-red-600 font-semibold mt-2">Remaining: 27 Days</p>

        <div className="flex items-center gap-3 mt-4">
          <Users className="w-10 h-10 text-blue-600" />
          <div>
            <p className="text-sm font-medium">
              Current Plan <span className="text-blue-500">({selectedPlan.name})</span>
            </p>
            <p className="font-semibold text-lg">${selectedPlan.price}/mo</p>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <button
            onClick={handleChange}
            className="mt-5 border-blue-600 text-blue-600 bg-white font-semibold border-2 hover:bg-blue-100 px-6 py-2 rounded-lg"
          >
            Change Plan
          </button>
        </div>
      </div>

      <Modal isOpen={open} onClose={handleCloseModal} title="Change Your Current Plan Now" size="lg">
        {selectedPlan && (
          <ChangePlanModal
            selectedPlan={selectedPlan} 
            setSelectedPlan={setSelectedPlan} 
            onClose={handleCloseModal} 
          />
        )}
      </Modal>
    </>
  );
};

export default ChangePlan;
