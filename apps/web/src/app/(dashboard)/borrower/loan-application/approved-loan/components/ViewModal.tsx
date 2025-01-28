import React from "react";

interface LoanDetails {
  id: number;
  amount: number;
  interest: number;
  paymentMethod: string;
  applicationType: string;
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    streetAddress: string;
    dateOfBirth: string;
    maritialState: string;
    occupation: string;
    presentEmployer: string;
    yearlyIncome: number;
    monthlyIncome: number;
    zipCode: string;
    livedInAddress: string;
  };
  purpose: string;
  securityInfo: {
    collateralDescription: string;
    collateralType: string;
    estimatedValue: number;
    guarantorsContact: string;
    guarantorsName: string;
    guarantorsRelationship: string;
  };
  status: string;
  term: string;
  createdAt: string;
  hearAboutUs: string;
  loanId: number;
  userId: number;
}

interface ViewModalProps {
  selectedLoan: LoanDetails | null;
}

const ViewModal: React.FC<ViewModalProps> = ({ selectedLoan }) => {
  if (!selectedLoan) {
    return <div>No loan details available</div>;
  }

  return (
    <div className=" p-6">
      <div className="space-y-4">
        <h4 className="text-lg font-semibold">Personal Information</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <p>
            <span className="font-medium">Full Name:</span>{" "}
            {selectedLoan.personalInfo.fullName || "N/A"}
          </p>
          <p>
            <span className="font-medium">Email:</span>{" "}
            {selectedLoan.personalInfo.email || "N/A"}
          </p>
          <p>
            <span className="font-medium">Date of Birth:</span>{" "}
            {selectedLoan.personalInfo.dateOfBirth
              ? new Date(
                  selectedLoan.personalInfo.dateOfBirth
                ).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
              : "N/A"}
          </p>
          <p>
            <span className="font-medium">Phone:</span>{" "}
            {selectedLoan.personalInfo.phone || "N/A"}
          </p>
          <p>
            <span className="font-medium">Marital Status:</span>{" "}
            {selectedLoan.personalInfo.maritialState || "N/A"}
          </p>
          <p>
            <span className="font-medium">Address:</span>{" "}
            {selectedLoan.personalInfo.address || "N/A"}
          </p>
          <p>
            <span className="font-medium">Street Address:</span>{" "}
            {selectedLoan.personalInfo.streetAddress || "N/A"}
          </p>
          <p>
            <span className="font-medium">City:</span>{" "}
            {selectedLoan.personalInfo.city || "N/A"}
          </p>
          <p>
            <span className="font-medium">ZIP Code:</span>{" "}
            {selectedLoan.personalInfo.zipCode || "N/A"}
          </p>
          <p>
            <span className="font-medium">Years at Current Address:</span>{" "}
            {selectedLoan.personalInfo.livedInAddress || "N/A"}
          </p>
        </div>

        <h4 className="text-lg font-semibold">Employment Information</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <p>
            <span className="font-medium">Present Employer:</span>{" "}
            {selectedLoan.personalInfo.presentEmployer || "N/A"}
          </p>
          <p>
            <span className="font-medium">Occupation:</span>{" "}
            {selectedLoan.personalInfo.occupation || "N/A"}
          </p>
          <p>
            <span className="font-medium">Monthly Income:</span>{" "}
            {selectedLoan.personalInfo.monthlyIncome || "N/A"}
          </p>
          <p>
            <span className="font-medium">Yearly Income:</span>{" "}
            {selectedLoan.personalInfo.yearlyIncome || "N/A"}
          </p>
        </div>

        <h4 className="text-lg font-semibold">Collateral Information</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <p>
            <span className="font-medium">Type:</span>{" "}
            {selectedLoan.securityInfo.collateralType || "N/A"}
          </p>
          <p>
            <span className="font-medium">Description:</span>{" "}
            {selectedLoan.securityInfo.collateralDescription || "N/A"}
          </p>
          <p>
            <span className="font-medium">Estimated Value:</span>{" "}
            {selectedLoan.securityInfo.estimatedValue || "N/A"}
          </p>
          <p>
            <span className="font-medium">Guarantor&apos;s Name:</span>{" "}
            {selectedLoan.securityInfo.guarantorsName || "N/A"}
          </p>
          <p>
            <span className="font-medium">Guarantor&apos;s Contact:</span>{" "}
            {selectedLoan.securityInfo.guarantorsContact || "N/A"}
          </p>
          <p>
            <span className="font-medium">Relationship:</span>{" "}
            {selectedLoan.securityInfo.guarantorsRelationship || "N/A"}
          </p>
        </div>

        <h4 className="text-lg font-semibold">Loan Details</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <p>
            <span className="font-medium">Application Type:</span>{" "}
            {selectedLoan.applicationType || "N/A"}
          </p>
          <p>
            <span className="font-medium">Amount:</span>{" "}
            {selectedLoan.amount || "N/A"}
          </p>
          <p>
            <span className="font-medium">Purpose:</span>{" "}
            {selectedLoan.purpose
              ? selectedLoan.purpose.replace("-", " ")
              : "N/A"}
          </p>
          <p>
            <span className="font-medium">Term:</span>{" "}
            {selectedLoan.term ? selectedLoan.term.replace("-", " ") : "N/A"}
          </p>
          <p>
            <span className="font-medium">Payment Method:</span>{" "}
            {selectedLoan.paymentMethod || "N/A"}
          </p>
          <p>
            <span className="font-medium">Interest:</span>{" "}
            {selectedLoan.interest || "N/A"}
          </p>
          <p>
            <span className="font-medium">Status:</span>{" "}
            {selectedLoan.status || "N/A"}
          </p>
        </div>

        <h4 className="text-lg font-semibold">Additional Information</h4>
        <div>
          <p>
            <span className="font-medium">Heard About Us:</span>{" "}
            {selectedLoan.hearAboutUs || "N/A"}
          </p>
          <p>
            <span className="font-medium">Sent Date:</span>{" "}
            {selectedLoan.createdAt
              ? new Date(selectedLoan.createdAt).toLocaleDateString()
              : "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ViewModal;
