
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { createResume } from "../Redux/Slice/resumeSlice";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ResumeForm = () => {
  const { templateId } = useParams();
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm();

  const navigate = useNavigate();

  useEffect(() => {
    if (templateId) {
      setValue("template_id", templateId);
    }
  }, [templateId, setValue]);

  const SubmitHandler = (input) => {
    const formData = {
      title: input.title,
      template_id: input.template_id,
    };
    console.log("Submitted form:", formData);

    dispatch(createResume(formData)).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        reset();
        toast.success("Resume saved successfully!");
        navigate("/careerCraft");
      } else {
        toast.error("Failed to save resume.");
      }
    });
  };

  const handleTemplateFocus = () => {
    navigate("/resume-template");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      <form
        onSubmit={handleSubmit(SubmitHandler)}
        className="bg-[#1A1A1A] p-8 rounded-2xl shadow-xl w-full max-w-md border border-orange-500"
      >
        <h2 className="text-2xl font-semibold text-center text-orange-400 mb-6">
          Template Details
        </h2>

        {/* Title Field */}
        <div className="mb-5">
          <label
            htmlFor="title"
            className="block text-sm font-medium text-gray-300 mb-2"
          >
            Title
          </label>
          <input
            id="title"
            type="text"
            placeholder="Enter title"
            {...register("title", { required: "Title is required" })}
            className={`w-full px-4 py-2 rounded-lg bg-black border ${
              errors.title ? "border-red-500" : "border-gray-700"
            } text-white focus:outline-none focus:ring-2 focus:ring-orange-500`}
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
          )}
        </div>

        {/* Template ID Field */}
        <div className="mb-5">
          <label
            htmlFor="template_id"
            className="block text-sm font-medium text-gray-300 mb-2"
          >
            Template ID
          </label>
          <input
            id="template_id"
            type="text"
            placeholder="Enter template ID"
            readOnly
            onClick={handleTemplateFocus}  
            {...register("template_id", {
              required: "Template ID is required",
            })}
            className={`w-full px-4 py-2 rounded-lg bg-black border ${
              errors.template_id ? "border-red-500" : "border-gray-700"
            } text-white focus:outline-none focus:ring-2 focus:ring-orange-500`}
          />
          {errors.template_id && (
            <p className="text-red-500 text-sm mt-1">
              {errors.template_id.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3 mt-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold rounded-lg shadow-md hover:from-orange-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105"
        >
          Submit
        </button>
      </form>
      <ToastContainer position="top-center" autoClose={2000} />
    </div>
  );
};

export default ResumeForm;