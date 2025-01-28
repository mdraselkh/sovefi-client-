import React from "react";

interface ApprovedData {
  id: number;
  fullName: string;
  streetAddress: string;
  phone: string;
  email: string;
  status: string;
  city: string;
  updatedAt?:string;
  createdAt?:string;
  price?:number;
  state?:string;
  planName?:string;
  zipCode?:number;
}

interface ViewModalProps {
  selectedData: ApprovedData | null;
}

const ViewInvestmentModal: React.FC<ViewModalProps> = ({ selectedData }) => {
  if (!selectedData) {
    return <div>No Investor details available</div>;
  }

  return (
    <div className="p-6">
      <div className="space-y-4">
        <h4 className="text-lg font-semibold">Personal Information</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <p>
            <span className="font-medium">Full Name:</span>{" "}
            {selectedData.fullName || "N/A"}
          </p>
          <p>
            <span className="font-medium">Email:</span>{" "}
            {selectedData.email || "N/A"}
          </p>

          <p>
            <span className="font-medium">Phone:</span>{" "}
            {selectedData.phone || "N/A"}
          </p>
          <p>
            <span className="font-medium">Street Address:</span>{" "}
            {selectedData.streetAddress || "N/A"}
          </p>
          <p>
            <span className="font-medium">Zip Code:</span>{" "}
            {selectedData.zipCode || "N/A"}
          </p>
          <p>
            <span className="font-medium">city:</span>{" "}
            {selectedData.city || "N/A"}
          </p>
          <p>
            <span className="font-medium">State:</span>{" "}
            {selectedData.state || "N/A"}
          </p>
        </div>

        <h4 className="text-lg font-semibold">Plans Information</h4>
        <div>
          <p>
            <span className="font-medium">Plan Name:</span>{" "}
            {selectedData.planName || "N/A"}
          </p>
          <p>
            <span className="font-medium">Plan Price:</span>{" "}
            ${selectedData.price || "N/A"}
          </p>
          <p>
            <span className="font-medium">Status:</span>{" "}
            {selectedData.status || "N/A"}
          </p>

          <p>
            <span className="font-medium">Sent Date:</span>{" "}
            {selectedData.createdAt
              ? new Date(selectedData.createdAt).toLocaleDateString()
              : "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ViewInvestmentModal;
