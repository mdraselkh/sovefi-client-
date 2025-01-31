import React from "react";

interface Users {
  id: number;
  createdAt: string;
  fullName: string;
  email: string;
  role: string;
  lastActive?: string;
  gender?: string;
  phone?: string;
}

interface ViewModalProps {
  selectedUser: Users | null;
}

const ViewUserModal: React.FC<ViewModalProps> = ({ selectedUser }) => {
  if (!selectedUser) {
    return <div>No user details available</div>;
  }

  return (
    <div className="p-6">
      <div className="space-y-4">
        <h4 className="text-lg font-semibold">Personal Information</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <p>
            <span className="font-medium">Full Name:</span>{" "}
            {selectedUser.fullName || "N/A"}
          </p>
          <p>
            <span className="font-medium">Email:</span>{" "}
            {selectedUser.email || "N/A"}
          </p>
          <p>
            <span className="font-medium">Date of Birth:</span>{" "}
            {selectedUser.createdAt
              ? new Date(selectedUser.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
              : "N/A"}
          </p>
          {/* <p>
            <span className="font-medium">Phone:</span>{" "}
            {selectedUser.phone || "N/A"}
          </p> */}
          <p>
            <span className="font-medium">Gender:</span>{" "}
            {selectedUser.gender || "N/A"}
          </p>
        </div>

        <h4 className="text-lg font-semibold">Additional Information</h4>
        <div>
          <p>
            <span className="font-medium">Role:</span>{" "}
            {selectedUser.role || "N/A"}
          </p>

          <p>
            <span className="font-medium">Joined Date:</span>{" "}
            {selectedUser.createdAt
              ? new Date(selectedUser.createdAt).toLocaleDateString()
              : "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ViewUserModal;
