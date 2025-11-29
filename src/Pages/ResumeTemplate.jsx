import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTemplates } from "../Redux/Slice/templateSlice";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";

const ResumeTemplate = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    data = [],
    loading,
    error,
  } = useSelector((state) => state.template || {});
  const [activeSection, setActiveSection] = useState("resume");

  useEffect(() => {
    dispatch(fetchTemplates());
  }, [dispatch]);

  const handleTemplateClick = (templateId) => {
    navigate(`/resume-form/${templateId}`);
  };

  const trackerColumns = [
    { title: "Wishlist" },
    { title: "Applied" },
    { title: "Interview" },
    { title: "Offer" },
    { title: "Rejected" },
  ];

  return (
    <div className="flex min-h-screen bg-black text-white font-sans">
      <aside className="w-64 bg-black flex flex-col justify-between py-8 px-6 border-r border-gray-800">
        <div>
          <div className="flex items-center space-x-2 mb-10">
            <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-orange-400 rounded-full flex items-center justify-center text-black font-bold text-lg">
              C
            </div>
            <h1 className="text-xl font-bold tracking-wide">
              CAREER<span className="text-pink-500">CRAFT</span>
            </h1>
          </div>

          <nav className="space-y-4 text-gray-300">
            <button
              onClick={() => setActiveSection("resume")}
              className={`w-full text-left py-2 px-3 rounded-md ${
                activeSection === "resume"
                  ? "bg-gradient-to-r from-pink-500 to-orange-400 text-white font-semibold"
                  : "hover:bg-gray-800 transition"
              }`}
            >
              Resume
            </button>
            <button
              onClick={() => setActiveSection("cover")}
              className={`w-full text-left py-2 px-3 rounded-md ${
                activeSection === "cover"
                  ? "bg-gray-800 text-white"
                  : "hover:bg-gray-800 transition"
              }`}
            >
              Cover Letter
            </button>
            <button
              onClick={() => setActiveSection("tracker")}
              className={`w-full text-left py-2 px-3 rounded-md ${
                activeSection === "tracker"
                  ? "bg-gray-800 text-white"
                  : "hover:bg-gray-800 transition"
              }`}
            >
              Job Tracker
            </button>
            <hr className="border-gray-200 my-4" />
          </nav>
        </div>
      </aside>

      <main className="flex-1 bg-white text-black p-10 overflow-y-auto">
        {activeSection === "resume" && (
          <>
            <h2 className="text-3xl font-bold mb-4 text-gray-800">
              Resume Templates
            </h2>
            {loading && <p className="text-gray-600">Loading templates...</p>}
            {error &&
              (() => {
                return (
                  <p className="text-red-500">
                    {error}
                  </p>
                );
              })()}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {data &&
                data.map((template) => (
                  <div
                    key={template.id}
                    onClick={() => handleTemplateClick(template.id)}
                    className="bg-white border border-gray-200 rounded-lg shadow hover:shadow-lg transition cursor-pointer"
                  >
                    <img
                      src={`http://krishanusaha.com${template.preview_image}`}
                      alt={template.name}
                      className="w-full h-56 object-cover rounded-t-lg"
                    />
                    <div className="p-4">
                      <h3 className="text-lg font-semibold text-gray-800 mb-1">
                        {template.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {template.description}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </>
        )}

        {/* Job Tracker Section */}
        {activeSection === "tracker" && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-gray-800"
          >
            <h2 className="text-3xl font-bold mb-2">Job Tracker</h2>
            <p className="text-gray-600 mb-8">
              Track and manage all your job applications in one place
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {trackerColumns.map((col, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  className="bg-gray-100 rounded-lg p-4 flex flex-col items-center border border-gray-200 shadow-sm"
                >
                  <div className="flex items-center justify-between w-full mb-3">
                    <h3 className="font-semibold text-lg">{col.title}</h3>
                    <span className="text-sm text-gray-500">0</span>
                  </div>

                  <div className="mt-auto w-full">
                    <button className="w-full flex items-center justify-center gap-2 py-2 bg-gray-300 rounded-md hover:bg-orange-200 transition text-gray-700 font-medium">
                      <Plus size={16} /> Add card
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default ResumeTemplate;
