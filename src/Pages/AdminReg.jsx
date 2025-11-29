import { motion } from "framer-motion";
import { FaArrowLeft, FaFacebook } from "react-icons/fa";
import { SiGmail, SiInstagram } from "react-icons/si";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch, useSelector } from "react-redux";
import { adminSignup } from "../Redux/Slice/adminAuthSlice";

export default function AdminReg() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.adminAuth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const SubmitHandler = async (input) => {
    try {
      const res = await dispatch(adminSignup(input)).unwrap();
      if (res) {
        toast.success("Admin registered successfully!");
        navigate("/adminlogin");
      }
    } catch (err) {
      console.error("Signup failed:", err);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <ToastContainer position="top-right" autoClose={3000} />

      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-lg flex flex-col md:flex-row overflow-hidden border border-orange-400">
        {/* Left Image Section */}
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

        {/* Right Form Section */}
        <motion.div
          className="md:w-1/2 w-full p-8 flex flex-col justify-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">
            Admin Registration
          </h2>

          <div className="flex items-center gap-2 mb-6 text-sm">
            <button className="p-2 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white">
              <FaArrowLeft />
            </button>
            <span className="text-black">Already have an account?</span>
            <Link
              to="/adminlogin"
              className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-3 py-1 rounded-md text-sm font-semibold"
            >
              Log in
            </Link>
          </div>

          {/* Signup Form */}
          <form
            onSubmit={handleSubmit(SubmitHandler)}
            className="flex flex-col gap-4"
          >
            <input
              type="text"
              placeholder="Your user name"
              {...register("username", { required: "Username is required" })}
              className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none"
            />
            {errors.username && (
              <p className="text-red-500 text-xs">{errors.username.message}</p>
            )}

            <input
              type="text"
              placeholder="Your first name"
              {...register("first_name", { required: "First name is required" })}
              className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none"
            />
            {errors.first_name && (
              <p className="text-red-500 text-xs">{errors.first_name.message}</p>
            )}

            <input
              type="text"
              placeholder="Your last name"
              {...register("last_name", { required: "Last name is required" })}
              className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none"
            />
            {errors.last_name && (
              <p className="text-red-500 text-xs">{errors.last_name.message}</p>
            )}

            <input
              type="email"
              placeholder="Enter email address"
              {...register("email", { required: "Email is required" })}
              className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none"
            />
            {errors.email && (
              <p className="text-red-500 text-xs">{errors.email.message}</p>
            )}

            <input
              type="password"
              placeholder="Password"
              {...register("password", { required: "Password is required" })}
              className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none"
            />
            {errors.password && (
              <p className="text-red-500 text-xs">{errors.password.message}</p>
            )}

            <input
              type="password"
              placeholder="Confirm Password"
              {...register("password_confirm", {
                required: "Confirm password is required",
              })}
              className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none"
            />
            {errors.password_confirm && (
              <p className="text-red-500 text-xs">
                {errors.password_confirm.message}
              </p>
            )}

            <input
              type="text"
              placeholder="Secret Key"
              {...register("secret_key", { required: "Secret key is required" })}
              className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none"
            />
            {errors.secret_key && (
              <p className="text-red-500 text-xs">
                {errors.secret_key.message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-md font-semibold text-white bg-gradient-to-r from-orange-500 to-pink-500 hover:opacity-90 transition disabled:opacity-50"
            >
              {loading ? "Creating..." : "Create Account"}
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
            By Continuing, You Confirm That You Have Read And Agree <br /> To
            Our Terms & Conditions.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
