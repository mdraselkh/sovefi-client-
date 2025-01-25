"use client";
import Image from "next/image";
import React from "react";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import axiosInstance from "@/lib/axiosInstance";
// import { toast } from "sonner";

// interface Users {
//   id: number;
//   createdAt: string;
//   fullName: string;
//   email: string;
//   role: string;
//   lastActive?:string;
// }

const AllUsers = () => {
  // Mock data for demonstration
  const data = [
    {
      id: 1,
      username: "JohnDoe",
      email: "johndoe@example.com",
      type: "Lender",
      lastActive: "Jan 4, 2025",
      dateAdded: "Dec 15, 2024",
    },
    {
      id: 2,
      username: "JaneSmith",
      email: "janesmith@example.com",
      type: "Borrower",
      lastActive: "Jan 3, 2025",
      dateAdded: "Nov 20, 2024",
    },
    {
      id: 3,
      username: "AliceBrown",
      email: "alicebrown@example.com",
      type: "Lender",
      lastActive: "Jan 2, 2025",
      dateAdded: "Jan 1, 2025",
    },
    {
      id: 4,
      username: "BobJones",
      email: "bobjones@example.com",
      type: "Borrower",
      lastActive: "Jan 1, 2025",
      dateAdded: "Dec 10, 2024",
    },
    {
      id: 5,
      username: "ClaraBell",
      email: "clarabell@example.com",
      type: "Lender",
      lastActive: "Dec 30, 2024",
      dateAdded: "Dec 1, 2024",
    },
    {
      id: 6,
      username: "DavidLee",
      email: "davidlee@example.com",
      type: "Borrower",
      lastActive: "Dec 25, 2024",
      dateAdded: "Nov 25, 2024",
    },
    {
      id: 7,
      username: "EvaGreen",
      email: "evagreen@example.com",
      type: "Lender",
      lastActive: "Dec 20, 2024",
      dateAdded: "Nov 15, 2024",
    },
    {
      id: 8,
      username: "FrankWhite",
      email: "frankwhite@example.com",
      type: "Borrower",
      lastActive: "Dec 15, 2024",
      dateAdded: "Nov 10, 2024",
    },
    {
      id: 9,
      username: "GraceHall",
      email: "gracehall@example.com",
      type: "Lender",
      lastActive: "Dec 10, 2024",
      dateAdded: "Nov 5, 2024",
    },
    {
      id: 10,
      username: "HenryClark",
      email: "henryclark@example.com",
      type: "Borrower",
      lastActive: "Dec 5, 2024",
      dateAdded: "Nov 1, 2024",
    },
  ];
  // const [user, setUserData] = useState({});

  // const handleRoleChange = async (id: number, newRole: string) => {
  //   try {
  //     axiosInstance
  //       .put(`/admin/userole/${id}`, { role: newRole })
  //       .then(() => {
  //         setUserData((prevData) => {
  //           const updatedUser = prevData.users.filter(
  //             (user) => user.id !== id
  //           );
  //           toast.success(`Status updated to ${newRole}`);
  //           return {
  //             ...prevData,
  //             users: updatedUser,
  //           };
  //         });
  //       });
  //   } catch (error) {
  //     console.error("Failed to update role.", error);
  //   }
  // };

  //  const [currentPage, setCurrentPage] = useState(1);
  //   const [totalPages, setTotalPages] = useState(1);
  //   const limit = 10;


 
  // useEffect(() => {
  //   fetchAllUsers(currentPage);
  // }, [currentPage]);

  // const fetchAllUsers = async (page: number) => {
  //   try {
  //     axiosInstance
  //       .get(`/admin/allusers`)
  //       .then((response: AxiosResponse) => {
  //         console.log("Response:", response.data);
  //         const data = response.data.data;
  //         if (data?.loans && Array.isArray(data.loans)) {
  //           setTotalPages(data.totalPages || 1);
  //           setUserData({
  //           data.users,
  //           });
  //           toast.success("All Users loans successfully!");
  //         } else {
  //           setUserData({ loans: [], totalPages: 1 });
  //           toast.error("Invalid response format.");
  //         }
  //       });
  //   } catch (error: unknown) {
  //     if (axios.isAxiosError(error)) {
  //       console.error(
  //         "Error fetching user:",
  //         error.response?.data || error.message
  //       );
  //       toast.error(
  //         error.response?.data?.message ||
  //           error.message ||
  //           "Failed to fetch user list."
  //       );
  //     } else {
  //       console.error("Unexpected error:", error);
  //     }
  //   }
  // };

  // console.log(user);


  const handleView = (id: number) => {
    console.log(`View action triggered for ${id}`);
  };

  const handleDelete = (id: number) => {
    console.log(`Delete action triggered for ${id}`);
  };

  return (
    <div className="overflow-x-auto mt-10 border rounded-xl border-[#64748B]">
      <table className="min-w-full table-auto">
        <thead>
          <tr className="bg-gray-100 shadow-md border-b border-gray-200 text-[#64748B] text-lg">
            <th className="px-8 py-6 text-left">Username</th>
            <th className="px-8 py-6 text-left">Role</th>
            <th className="px-8 py-6 text-left">Last Active</th>
            <th className="px-8 py-6 text-left">Date Joined</th>
            <th className="px-8 py-6 text-left">Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id} className="border-b">
              <td className="px-8 py-6 flex items-center gap-3">
                <Image
                  src="/user-icon.png"
                  alt="profile"
                  width={40}
                  height={40}
                  className="w-14 h-14"
                />
                <div className="flex flex-col items-start gap-1">
                  <p className="font-semibold text-[#020817]">
                    {item.username}
                  </p>
                  <p className="text-[#64748B]">{item.email}</p>
                </div>
              </td>
              <td className="px-8 py-6">
                <span
                  className={`px-4 py-1 font-semibold rounded-r-full rounded-l-full ${
                    item.type === "Lender"
                      ? "bg-[#DBEFE2] text-[#26AF4A]"
                      : item.type === "Borrower"
                        ? "bg-[#E5EBFD] text-[#162176]"
                        : "bg-gray-200 text-gray-700"
                  }`}
                >
                  {item.type}
                </span>
              </td>
              <td className="px-8 py-6 text-[#64748B]">{item.lastActive}</td>
              <td className="px-8 py-6 text-[#64748B]">{item.dateAdded}</td>
              <td className="px-8 py-6 flex gap-3">
                {/* <Select
                  value={item.role}
                  onValueChange={(value: string) =>
                    handleRoleChange(item.id, value)
                  }
                >
                  <SelectTrigger className="w-28 text-sm font-semibold bg-transparent border-none shadow-none focus:outline-none focus:border-none focus:ring-0">
                    <SelectValue>{item.role}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="UNVERIFIED">Unverified</SelectItem>
                    <SelectItem value="LENDER">Lender</SelectItem>
                    <SelectItem value="BORROWER">Borrower</SelectItem>
                  </SelectContent>
                </Select> */}
                <button onClick={() => handleView(item.id)}>
                  <Image src="/view.svg" alt="edit" width={20} height={20} />
                </button>
                <button onClick={() => handleDelete(item.id)}>
                  <Image src="/delete.svg" alt="edit" width={20} height={20} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AllUsers;
