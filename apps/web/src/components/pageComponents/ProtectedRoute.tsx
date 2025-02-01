import { useEffect } from "react";
import { useDispatch } from "react-redux";
import axiosInstance from "@/lib/axiosInstance";
import { setUser } from "@/redux/store/userSlice";



const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useDispatch();
  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    axiosInstance
      .get(`/auth/profile`)
      .then((response) => {
        console.log(response.data.data);
        const userData = response.data.data;

        dispatch(setUser(userData));
      })
      .catch((error) => console.error("Error fetching user data:", error));
  };

  return <>{children}</>;
};

export default ProtectedRoute;
