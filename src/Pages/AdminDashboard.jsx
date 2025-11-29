import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, deleteUserById } from "../Redux/Slice/usersSlice";
import { addTemplate } from "../Redux/Slice/addTemplatesSlice"; 
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  Home,
  BarChart3,
  PlusSquare,
  Trash2,
  User,
} from "lucide-react";
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
} from "recharts";

import { useForm } from "react-hook-form";

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { list, count, loading, error } = useSelector((state) => state.user);

 
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const [activeTab, setActiveTab] = useState("Dashboard");
  const [previewSrc, setPreviewSrc] = useState(null);
  const [selectedFilesNames, setSelectedFilesNames] = useState({
    preview_image: null,
    file: null,
  });

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleDelete = async (id) => {
    try {
      await dispatch(deleteUserById(id)).unwrap();
      toast.success("User deleted successfully!");
    } catch (err) {
      toast.error("Failed to delete user.");
    }
  };

 
  const previewImageFile = watch("preview_image");
  const htmlFile = watch("file");

  useEffect(() => {
    
    if (previewImageFile && previewImageFile.length > 0) {
      const file = previewImageFile[0];
      setSelectedFilesNames((p) => ({ ...p, preview_image: file.name }));
      const url = URL.createObjectURL(file);
      setPreviewSrc(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setPreviewSrc(null);
      setSelectedFilesNames((p) => ({ ...p, preview_image: null }));
    }
  }, [previewImageFile]);

  useEffect(() => {
    if (htmlFile && htmlFile.length > 0) {
      const file = htmlFile[0];
      setSelectedFilesNames((p) => ({ ...p, file: file.name }));
    } else {
      setSelectedFilesNames((p) => ({ ...p, file: null }));
    }
  }, [htmlFile]);

  const navItems = [
    { name: "Dashboard", icon: <Home size={20} /> },
    { name: "Charts", icon: <BarChart3 size={20} /> },
    { name: "Add Templates", icon: <PlusSquare size={20} /> },
  ];

  const userGrowthData = [
    { month: "Jan", users: 120 },
    { month: "Feb", users: 200 },
    { month: "Mar", users: 320 },
    { month: "Apr", users: 410 },
    { month: "May", users: 580 },
    { month: "Jun", users: 720 },
  ];

  const resumeData = [
    { name: "Professional", value: 400 },
    { name: "Modern", value: 300 },
    { name: "Creative", value: 300 },
    { name: "Minimal", value: 200 },
  ];

  const COLORS = ["#ff8b38", "#0088FE", "#00C49F", "#FFBB28"];

  const templateUsage = [
    { name: "Template 1", resumes: 120 },
    { name: "Template 2", resumes: 90 },
    { name: "Template 3", resumes: 150 },
    { name: "Template 4", resumes: 80 },
  ];

  
  const SubmitHandler = async (input) => {
    try {
     
      const formData = new FormData();
      formData.append("name", input.name);
      formData.append("description", input.description);

     
      if (input.preview_image && input.preview_image.length > 0) {
        formData.append("preview_image", input.preview_image[0]);
      }
      if (input.file && input.file.length > 0) {
        formData.append("file", input.file[0]);
      }

      await dispatch(addTemplate(formData)).unwrap();

      toast.success("Template added successfully!");
      reset();
      setPreviewSrc(null);
      setSelectedFilesNames({ preview_image: null, file: null });
     
    } catch (err) {
      
      const msg = err?.message || "Failed to add template.";
      toast.error(msg);
    }
  };

  return (
    <div className="min-h-screen flex flex-col sm:flex-row bg-gray-50 text-gray-800">
    
      <div className="w-full sm:w-64 bg-white shadow-md p-4 flex flex-row sm:flex-col justify-between sm:justify-start overflow-x-auto sm:overflow-visible">
        <h1 className="text-2xl font-semibold mb-4 sm:mb-6 text-center text-orange-300 whitespace-nowrap">
          Admin
        </h1>
        <nav className="flex sm:flex-col gap-3">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-200 ${
                activeTab === item.name
                  ? "bg-orange-100 text-orange-600 font-semibold"
                  : "hover:bg-orange-50 hover:text-orange-500"
              }`}
            >
              {item.icon}
              <span>{item.name}</span>
            </button>
          ))}
        </nav>
      </div>

     
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto">
        <ToastContainer position="top-right" autoClose={2000} />

        
        {activeTab === "Dashboard" && (
          <>
           
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="bg-white p-5 rounded-2xl shadow-md flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <User className="text-blue-600" />
                </div>
                <div>
                  <p className="text-lg font-semibold">{count}</p>
                  <p className="text-gray-500 text-sm">Users</p>
                </div>
              </div>
            </motion.div>

           
            <motion.div
              className="bg-white rounded-2xl shadow-md p-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <User className="text-blue-500" /> Latest Users
              </h2>

              {loading ? (
                <p className="text-center text-gray-400 py-8">Loading users...</p>
              ) : error ? (
                <p className="text-center text-red-500 py-8">{error}</p>
              ) : list.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No users available.</p>
              ) : (
                <ul className="flex flex-col gap-4">
                  {list?.map((user) => (
                    <motion.li
                      key={user?.id}
                      whileHover={{ scale: 1.02 }}
                      className="flex justify-between items-center bg-gray-50 rounded-xl p-4 hover:shadow-sm"
                    >
                      <div>
                        <p className="font-semibold text-gray-800">
                          {user?.first_name}
                        </p>
                        <p className="text-sm text-gray-500">{user?.username}</p>
                        <p className="text-sm text-gray-500">{user?.email}</p>
                      </div>
                      <button
                        onClick={() => handleDelete(user.id)}
                        className="text-red-500 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </motion.li>
                  ))}
                </ul>
              )}
            </motion.div>
          </>
        )}

   
        {activeTab === "Charts" && (
          <motion.div
            className="space-y-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-2xl font-bold text-orange-500 mb-4">
              Smart Resume Builder Analytics
            </h2>

            
            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="text-lg font-semibold mb-4 text-gray-700">
                User Growth Over Time
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={userGrowthData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="users" stroke="#ff8b38" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            
            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="text-lg font-semibold mb-4 text-gray-700">
                Resume Template Popularity
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={resumeData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={120}
                    fill="#8884d8"
                    label
                  >
                    {resumeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

           
            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="text-lg font-semibold mb-4 text-gray-700">
                Templates Usage (Resumes Created)
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={templateUsage}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="resumes" fill="#ff8b38" barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        )}

    
        {activeTab === "Add Templates" && (
          <motion.div
            className="bg-white rounded-2xl shadow-md p-6 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-2xl font-bold text-orange-500 mb-4">
              Add New Template
            </h2>

            <form onSubmit={handleSubmit(SubmitHandler)} className="space-y-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Template Name
                </label>
                <input
                  type="text"
                  {...register("name", { required: "Template name is required", maxLength: { value: 100, message: "Max 100 characters" } })}
                  className={`w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-200 ${
                    errors.name ? "border-red-300" : "border-gray-200"
                  }`}
                  placeholder="Enter template name (e.g. template_2)"
                  aria-invalid={errors.name ? "true" : "false"}
                />
                {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name.message}</p>}
              </div>

             
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  {...register("description", { required: "Description is required", maxLength: { value: 500, message: "Max 500 characters" } })}
                  rows={4}
                  className={`w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-200 ${
                    errors.description ? "border-red-300" : "border-gray-200"
                  }`}
                  placeholder="This is a demo template"
                  aria-invalid={errors.description ? "true" : "false"}
                />
                {errors.description && <p className="text-sm text-red-500 mt-1">{errors.description.message}</p>}
              </div>

             
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preview Image
                </label>
                <div className="flex flex-col sm:flex-row gap-4 items-start">
                  <div className="w-full sm:w-1/2">
                    <input
                      type="file"

                      {...register("preview_image", {
                        required: "Preview image is required",
                        validate: {
                          isImage: (files) =>
                            files && files.length > 0 && files[0].type.startsWith("image/")
                              ? true
                              : "Selected file must be an image",
                        },
                      })}
                      className="w-full text-sm"
                    />
                    {errors.preview_image && (<p className="text-sm text-red-500 mt-1">{errors.preview_image.message}</p>)}
                    {selectedFilesNames.preview_image && (
                      <p className="text-xs text-gray-500 mt-2">Selected: {selectedFilesNames.preview_image}</p>
                    )}
                  </div>

                  <div className="w-full sm:w-1/2 flex justify-center items-center">
                    {previewSrc ? (
                      <div className="w-40 h-28 rounded-lg overflow-hidden border border-gray-100 shadow-sm">
                        <img src={previewSrc} alt="preview" className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <div className="w-40 h-28 rounded-lg border-dashed border-2 border-gray-200 flex items-center justify-center text-gray-400">
                        No preview
                      </div>
                    )}
                  </div>
                </div>
              </div>

             
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Template File (HTML)
                </label>
                <input
                  type="file"
                  accept=".html,.htm"
                  {...register("file", { required: "Template file is required" })}
                  className="w-full text-sm"
                />
                {errors.file && <p className="text-sm text-red-500 mt-1">{errors.file.message}</p>}
                {selectedFilesNames.file && (
                  <p className="text-xs text-gray-500 mt-2">Selected: {selectedFilesNames.file}</p>
                )}
              </div>

            
              <div className="flex justify-end">
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 bg-orange-400 hover:bg-orange-500 text-white px-5 py-2 rounded-2xl font-semibold shadow-md transition-colors disabled:opacity-60"
                >
                  {isSubmitting ? "Uploading..." : "Add Template"}
                </motion.button>
              </div>
            </form>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
