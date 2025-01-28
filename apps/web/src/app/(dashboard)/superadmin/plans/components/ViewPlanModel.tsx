import { InvestmentJoinedData } from "@/types/planType";
import React from "react";

interface ViewModalProps {
  selectedPlan: InvestmentJoinedData | null;
}

const ViewPlanModal: React.FC<ViewModalProps> = ({ selectedPlan }) => {
  if (!selectedPlan) {
    return <div>No Plans details available</div>;
  }

  return (
    <div className="p-6">
      <div className="space-y-4">
        <h4 className="text-lg font-semibold">Personal Information</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <p>
            <span className="font-medium">Full Name:</span>{" "}
            {selectedPlan.fullName || "N/A"}
          </p>
          <p>
            <span className="font-medium">Email:</span>{" "}
            {selectedPlan.email || "N/A"}
          </p>

          <p>
            <span className="font-medium">Phone:</span>{" "}
            {selectedPlan.phone || "N/A"}
          </p>
          <p>
            <span className="font-medium">Street Address:</span>{" "}
            {selectedPlan.streetAddress || "N/A"}
          </p>
          <p>
            <span className="font-medium">Zip Code:</span>{" "}
            {selectedPlan.zipCode || "N/A"}
          </p>
          <p>
            <span className="font-medium">city:</span>{" "}
            {selectedPlan.city || "N/A"}
          </p>
          <p>
            <span className="font-medium">State:</span>{" "}
            {selectedPlan.state || "N/A"}
          </p>
        </div>

        <h4 className="text-lg font-semibold">Plans Information</h4>
        <div>
          <p>
            <span className="font-medium">Plan Name:</span>{" "}
            {selectedPlan.planName || "N/A"}
          </p>
          <p>
            <span className="font-medium">Plan Price:</span>{" "}
            ${selectedPlan.price || "N/A"}
          </p>

          <p>
            <span className="font-medium">Sent Date:</span>{" "}
            {selectedPlan.createdAt
              ? new Date(selectedPlan.createdAt).toLocaleDateString()
              : "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ViewPlanModal;
