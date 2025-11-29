import { motion } from "framer-motion";
import { FaArrowLeft, FaFacebook } from "react-icons/fa";
import { SiGmail, SiInstagram } from "react-icons/si";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { adminLogin } from "../Redux/Slice/adminAuthSlice";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AdminLogin() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.adminAuth);

  const SubmitHandler = async (input) => {
  try {
    const result = await dispatch(adminLogin(input));

    if (adminLogin.fulfilled.match(result)) {
      toast.success("Admin login successful!");
      navigate("/admindashboard"); 
    }
  } catch (error) {
    toast.error("Something went wrong. Please try again.");
  }
};


  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-lg flex flex-col md:flex-row overflow-hidden border border-orange-400">
        {/* Left image */}
        <motion.div
          className="md:w-1/2 w-full flex items-center justify-center bg-gray-100"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="/images/signup-login.jpg"
            alt="Signup Visual"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Form section */}
        <motion.div
          className="md:w-1/2 w-full p-8 flex flex-col justify-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">
            Admin Login
          </h2>

          <div className="flex items-center gap-2 mb-6 text-sm">
            <button className="p-2 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white">
              <FaArrowLeft />
            </button>
            <span className="text-black">You don't have an account?</span>
            <Link
              to="/admin"
              className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-3 py-1 rounded-md text-sm font-semibold"
            >
              Create Account
            </Link>
          </div>

          <form onSubmit={handleSubmit(SubmitHandler)} className="flex flex-col gap-4">
            <input
              type="email"
              {...register("email", { required: true })}
              placeholder="Enter email address"
              className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none"
            />
            <input
              type="password"
              {...register("password", { required: true })}
              placeholder="Password"
              className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-md font-semibold text-white bg-gradient-to-r from-orange-500 to-pink-500 hover:opacity-90 transition"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <div className="my-6 flex items-center gap-2 text-gray-500">
            <div className="flex-1 h-px bg-gray-300"></div>
            <span className="text-sm">Or</span>
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>

          <div className="flex justify-center gap-4">
            <button className="p-3 border border-orange-300 rounded-md hover:bg-orange-500 hover:text-white">
              <SiGmail className="text-xl" />
            </button>
            <button className="p-3 border border-orange-300 rounded-md hover:bg-orange-500 hover:text-white">
              <SiInstagram className="text-xl" />
            </button>
            <button className="p-3 border border-orange-300 rounded-md hover:bg-orange-500 hover:text-white">
              <FaFacebook className="text-xl" />
            </button>
          </div>

          <p className="text-xs text-center mt-6 text-gray-600">
            By Continuing, You Confirm That You Have Read And Agree <br /> To Our Terms & Conditions.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
