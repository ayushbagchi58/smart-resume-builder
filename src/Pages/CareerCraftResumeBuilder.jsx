import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { fetchResumes } from "../Redux/Slice/resumeSlice";

const CareerCraftResumeBuilder = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [activeSection, setActiveSection] = useState("resume");

 const { data, loading, error } = useSelector((state) => state.resume);
 const {isAuthenticated}=useSelector((state)=>state.auth);

  useEffect(() => {
    if(!isAuthenticated){
      const timer=setTimeout(() => {
        navigate("/login")
      }, 1000);
      return()=>clearTimeout(timer)
    }else{
      dispatch(fetchResumes());
    }
  }, [dispatch,isAuthenticated,navigate]);

 if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black text-white text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="p-8 bg-gray-900 rounded-xl shadow-lg"
        >
          <h2 className="text-2xl font-bold mb-4">
            Please login first to start building your resume
          </h2>
          <p className="text-gray-400 text-sm">
            Redirecting to login page...
          </p>
        </motion.div>
      </div>
    );
  }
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
              className={`w-full text-left py-2 px-3 rounded-md font-semibold ${
                activeSection === "resume"
                  ? "bg-gradient-to-r from-pink-500 to-orange-400 text-white"
                  : "hover:bg-gray-800 transition"
              }`}
            >
              Resume
            </button>

            <button className="w-full text-left py-2 px-3 rounded-md hover:bg-gray-800 transition">
              Cover Letter
            </button>

            <button
              onClick={() => setActiveSection("job-tracker")}
              className={`w-full text-left py-2 px-3 rounded-md font-semibold ${
                activeSection === "job-tracker"
                  ? "bg-gradient-to-r from-pink-500 to-orange-400 text-white"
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
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold mb-2">Start building your resume</h2>
            <p className="text-gray-600 mb-8">
              Your first resume - 100% free, all design features, Unlimited downloads - Yes really.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
              <div className="flex flex-col space-y-4">
                <div
                  onClick={() => navigate("/resume-form/blank")}
                  className="cursor-pointer border-2 border-dashed border-gray-300 flex flex-col items-center justify-center h-44 rounded-lg hover:border-gray-500 transition bg-white"
                >
                  <div className="text-4xl text-gray-400 mb-2">+</div>
                  <p className="font-semibold text-gray-600">New blank</p>
                </div>
              </div>
            </div>

            <section>
              <h3 className="text-xl font-semibold mb-4">Your created resumes</h3>

              {loading && <p className="text-gray-600">Loading resumes...</p>}
              {error && <p className="text-red-500">Error: {JSON.stringify(error)}</p>}

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-4">
                {Array.isArray(data) &&
                  data.map((r) => {
                    const templateName = r?.template?.name;
                    const previewImage = r?.template?.preview_image;

                    return (
                      <div
                        key={r?.id}
                        className="bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer transform hover:scale-105 transition"
                        onClick={() => navigate(`/resume-edit/${r?.id}`)}
                      >
                        <div className="h-40 w-full bg-gray-100 flex items-center justify-center overflow-hidden">
                          {previewImage ? (
                            <img
                              src={previewImage}
                              alt={templateName}
                              className="object-cover h-full w-full"
                            />
                          ) : (
                            <div className="text-gray-500">No preview</div>
                          )}
                        </div>
                        <div className="p-4">
                          <h4 className="font-semibold text-lg text-gray-800">{templateName}</h4>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </section>
          </motion.div>
        )}

        
        {activeSection === "job-tracker" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="space-y-8"
          >
            <h2 className="text-3xl font-bold">Job Tracker</h2>
            <p className="text-gray-600">
              Track and manage all your job applications in one place
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {["Wishlist", "Applied", "Interview", "Offer", "Rejected"].map((stage) => (
                <motion.div
                  key={stage}
                  whileHover={{ scale: 1.03 }}
                  className="bg-gray-50 rounded-xl shadow-md p-4 flex flex-col"
                >
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-bold text-lg">{stage}</h3>
                    <span className="text-gray-500 text-sm">0</span>
                  </div>
                  <div className="flex-1 flex items-center justify-center">
                    <button className="bg-gray-200 hover:bg-gray-300 transition rounded-md py-2 px-3 text-sm font-medium text-gray-700 flex items-center justify-center gap-1">
                      <span className="text-lg">＋</span> Add card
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

export default CareerCraftResumeBuilder;
