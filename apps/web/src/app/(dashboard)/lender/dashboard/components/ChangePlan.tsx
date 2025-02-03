"use client";
import { Modal } from "@/components/ui/Modal";
import { Users } from "lucide-react";
import React, { useEffect, useState } from "react";
import ChangePlanModal from "./ChangePlanModal";
import axiosInstance from "@/lib/axiosInstance";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import LoadingSpinner from "@/app/(dashboard)/components/LoadingSpinner";
import { AxiosResponse } from "axios";

interface InvestmentJoinedData {
  id: number;
  userId: number;
  fullName: string;
  planName: string;
  phone: string;
  email: string;
  status: string;
  updatedAt?: string;
  createdAt?: string;
  price?: number;
  state?: string;
  streetAddress?: string;
  city?: string;
  zipCode?: number;
}

const ChangePlan = () => {
  const [open, setOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState({
    id: 0,
    name: "",
    price: 0,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [planStatus, setPlanStatus] = useState<string>("Approved");

  const user = useSelector((state: RootState) => state.user.user);

  const currentPage = 1;
  const searchData = "";
  // const status = "Approved";
  const limit = 100;
  useEffect(() => {
    if (user) {
      fetchApprovedInvesment(currentPage, planStatus);
    }
  }, [user, currentPage, planStatus]);

  const fetchApprovedInvesment = async (page: number, status: string) => {
    try {
      setIsLoading(true);

      const params: Record<string, string> = {
        page: String(page),
        limit: String(limit),
        status: status,
      };

      // if (filterData) {
      //   params.date = filterData;
      // }

      if (searchData) {
        params.search = searchData;
      }
      // if (status) {
      //   params.status = status;
      // }

      const queryString = new URLSearchParams(params).toString();

      axiosInstance
        .get(`/invester?${queryString}`)
        .then((response: AxiosResponse) => {
          console.log("Response:", response.data);
          const { investers } = response.data.data;

          console.log(user?.id);
          console.log(investers);
          if (investers && investers.length > 0) {
            const userPlan = investers.find(
              (invester: InvestmentJoinedData) =>
                invester.userId === Number(user?.id)
            );
            console.log(userPlan);
            setPlanStatus(userPlan?.status || "Pending");
            console.log(planStatus);

            if (userPlan) {
              setSelectedPlan({
                id: userPlan.id,
                name: userPlan.planName || "",
                price: userPlan.price || 0,
              });
            } else {
              setSelectedPlan({
                id: 0,
                name: "",
                price: 0,
              });
              setPlanStatus("Pending");
            }
          }
        });
    } catch (error) {
      console.error("Error fetching approved investments:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading || !user) {
    return <LoadingSpinner />;
  }

  const handleChange = () => {
    setOpen(true);
  };

  const handleCloseModal = () => {
    setOpen(false);
  };

  console.log(selectedPlan);

  return (
    <>
      <div className="p-6 w-full rounded-2xl shadow-md border bg-white">
        <h2 className="text-lg font-semibold">Current Plan</h2>
        <p className="text-gray-500 text-sm">
          Information about your current plan
        </p>
        {/* <p className="text-red-600 font-semibold mt-2">Remaining: 27 Days</p> */}
        {planStatus === "Pending" && (
          <p className="text-red-600 font-semibold mt-2">
            Your plan is pending approval from the super admin.
          </p>
        )}

        <div className="flex items-center gap-3 mt-4">
          <Users className="w-10 h-10 text-blue-600" />
          <div>
            <p className="text-sm font-medium">
              Current Plan{" "}
              <span className="text-blue-500">
                ({selectedPlan.name ? selectedPlan.name : "No plan selected"})
              </span>
            </p>
            <p className="font-semibold text-lg">${selectedPlan.price}</p>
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

      <Modal
        isOpen={open}
        onClose={handleCloseModal}
        title="Change Your Current Plan Now"
        size="lg"
      >
        {selectedPlan && (
          <ChangePlanModal
            selectedPlan={selectedPlan}
            setSelectedPlan={setSelectedPlan}
            onClose={handleCloseModal}
            setPlanStatus={setPlanStatus}
          />
        )}
      </Modal>
    </>
  );
};

export default ChangePlan;
