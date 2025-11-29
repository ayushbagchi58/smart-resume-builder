import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { fetchProfile } from "../Redux/Slice/profileSlice";

const ViewProfile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { profile, loading } = useSelector((state) => state.profile);

  
  useEffect(() => {
    dispatch(fetchProfile());
  }, [dispatch]);

 
  useEffect(() => {
    if (!loading && (!profile || !profile?.id)) {
      const timer = setTimeout(() => {
        navigate("/myprofile");
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [loading, profile, navigate]);


  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100 dark:bg-gray-900">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full"
        ></motion.div>
      </div>
    );
  }

 
  if (!loading && (!profile || !profile?.id)) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50 dark:bg-gray-900">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg text-center max-w-md mx-auto"
        >
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
            You haven’t created your profile yet.
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Redirecting you to the create profile page...
          </p>
        </motion.div>
      </div>
    );
  }

  
  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-orange-100 via-white to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 w-full max-w-md sm:max-w-lg"
      >
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <motion.img
            src={profile?.image}
            alt="Profile"
            className="w-32 h-32 object-cover rounded-full border-4 border-orange-500 shadow-md"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 200 }}
          />
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-1">
              {profile?.name}
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-2">
              {profile?.email_address}
            </p>
          </div>
        </div>

        <div className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-4">
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
            <span>Phone</span>
            <span>{profile?.mobile_number}</span>
          </div>
           <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
            <span>Work status</span>
            <span>{profile?.work_status}</span>
          </div>
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mt-2">
            <span>Total experience months</span>
            <span>{profile?.total_experience_months}</span>
          </div>
           <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mt-2">
            <span>Total experience years</span>
            <span>{profile?.total_experience_years}</span>
          </div>
           <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mt-2">
            <span>Current Salary</span>
            <span>{profile?.current_salary}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ViewProfile;
