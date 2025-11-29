import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { createProfile} from "../Redux/Slice/profileSlice";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const UserProfile = () => {
  const dispatch = useDispatch();
  const navigate=useNavigate()
  const { loading } = useSelector((state) => state.profile);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const SubmitHandler = (input) => {
  const formData = new FormData();
  formData.append("name", input.name);
  formData.append("work_status", input.work_status);
  formData.append("total_experience_years", input.total_experience_years);
  formData.append("total_experience_months", input.total_experience_months);
  formData.append("current_salary", input.current_salary);
  formData.append("mobile_number", input.mobile_number);
  formData.append("email_address", input.email_address);
  formData.append("image", input.image[0]); 

  dispatch(createProfile(formData));
  toast.success("Profile created successfully!");
  navigate("/viewprofile");
  reset();
};



  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="w-full max-w-lg bg-white p-6 rounded-2xl shadow-lg border-2 border-orange-500"
      >
        <h2 className="text-2xl font-bold mb-4 text-orange-600 text-center">
          Create Profile
        </h2>
        <form
          onSubmit={handleSubmit(SubmitHandler)}
          className="flex flex-col gap-4"
          encType="multipart/form-data"
        >
         
          <input
            type="text"
            placeholder="Name"
            {...register("name", { required: true })}
            className="p-3 rounded-lg border-2 border-orange-400 focus:border-orange-600 outline-none"
          />
          {errors.name && (
            <span className="text-red-500 text-sm">Name is required</span>
          )}

         
          <select
            {...register("work_status", { required: true })}
            className="p-3 rounded-lg border-2 border-orange-400 focus:border-orange-600 outline-none"
          >
            <option value="">Select Work Status</option>
            <option value="experienced">Experienced</option>
            <option value="fresher">Fresher</option>
          </select>
          {errors.work_status && (
            <span className="text-red-500 text-sm">
              Work status is required
            </span>
          )}

          
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="number"
              placeholder="Experience Years"
              {...register("total_experience_years", {
                required: true,
                min: 0,
              })}
              className="p-3 rounded-lg border-2 border-orange-400 focus:border-orange-600 outline-none flex-1"
            />
            <input
              type="number"
              placeholder="Experience Months"
              {...register("total_experience_months", {
                required: true,
                min: 0,
                max: 11,
              })}
              className="p-3 rounded-lg border-2 border-orange-400 focus:border-orange-600 outline-none flex-1"
            />
          </div>

         
          <input
            type="number"
            placeholder="Current Salary"
            {...register("current_salary", { required: true, min: 0 })}
            className="p-3 rounded-lg border-2 border-orange-400 focus:border-orange-600 outline-none"
          />

         
          <input
            type="text"
            placeholder="Mobile Number"
            {...register("mobile_number", {
              required: true,
              pattern: /^[0-9]{10}$/,
            })}
            className="p-3 rounded-lg border-2 border-orange-400 focus:border-orange-600 outline-none"
          />
          {errors.mobile_number && (
            <span className="text-red-500 text-sm">
              Enter valid 10-digit number
            </span>
          )}

         
          <input
            type="email"
            placeholder="Email Address"
            {...register("email_address", { required: true })}
            className="p-3 rounded-lg border-2 border-orange-400 focus:border-orange-600 outline-none"
          />

          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Upload Profile Image
            </label>
            <input
              type="file"
              {...register("image", { required: true })}
              className="p-2 rounded-lg border-2 border-orange-400 focus:border-orange-600 outline-none w-full"
            />
            {errors.image && (
              <span className="text-red-500 text-sm">
                Profile image is required
              </span>
            )}
          </div>

        
          <button
            type="submit"
            disabled={loading}
            className="bg-orange-500 text-white p-3 rounded-lg hover:bg-orange-600 transition"
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default UserProfile;
