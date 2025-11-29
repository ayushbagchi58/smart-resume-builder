import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTemplates } from "../Redux/Slice/templateSlice";
import { Link } from "react-router-dom";
const ResumeSection = () => {
  const templateCategories = [
    "All Template",
    "Modern",
    "Traditional",
    "Simple",
    "Creative",
    "ATS",
    "One Page",
    "Two column",
    "Photo",
  ];
  const [selectedCategory, setSelectedCategory] = useState("All Template");
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.template);
  const BASE_URL = "http://krishanusaha.com";

  useEffect(() => {
    if (selectedCategory === "All Template") {
      dispatch(fetchTemplates());
    }
  }, [selectedCategory, dispatch]);

  return (
    <div className="flex flex-col items-center justify-center bg-white mt-20 mb-20 font-sans">
      <h1 className="text-4xl md:text-5xl font-medium text-gray-900 mb-6">
        Resume Template
      </h1>

      <p className="text-base text-center max-w-2xl mb-12 text-gray-700">
        Choose from our free resume templates and build your resume. Our
        intuitive drag-and-drop Resume Builder lets you customize in minutes and
        download as a PDF. Start now and enjoy it for free for seven days.
      </p>

      <div className="flex space-x-8 mb-16">
        <Link to="/careerCraft">
         <button className="w-full sm:w-auto inline-flex font-semibold rounded-xl items-center px-5 py-2 border border-transparent text-xl shadow-sm text-white bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition-all duration-300 transform hover:scale-105">
          Import Resume
        </button>
        </Link>
       
        <button
          className="px-6 py-3 text-lg font-semibold rounded-lg border-2 text-gray-800 transition duration-300 transform hover:scale-105"
          style={{
            borderColor: "#FF6F61",
            background: "white",
          }}
        >
          Create Now
        </button>
      </div>

      
      <div className="flex flex-wrap justify-center gap-3 max-w-6xl mb-10">
        {templateCategories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-6 py-2 text-sm font-medium rounded-full border ${selectedCategory === category
                ? "bg-gradient-to-r from-orange-500 to-pink-500 text-white border-transparent"
                : "bg-gray-200 text-gray-800 border-orange-600 hover:bg-gray-100"
              }`}
          >
            {category}
          </button>
        ))}
      </div>

     
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl w-full px-5">
        {loading && <p className="col-span-3 text-center">Loading...</p>}
        {error && (
          <p className="col-span-3 text-center text-red-500">{error}</p>
        )}
        {!loading &&
          !error &&
          data?.map((template) => (
            <div
              key={template?.id}
              className="bg-gray-900 rounded-2xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 flex flex-col"
            >
             
              <div className="relative w-full h-100 flex items-center justify-center bg-gray-900 px-4">
                <img
                  src={`${BASE_URL}${template?.preview_image}`}
                  alt={template?.name}
                  className="w-200 h-80 rounded-xl"
                />
                <button className="absolute bottom-4 left-1/2 -translate-x-1/2 px-2 py-4 rounded-lg   font-semibold text-sm bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 shadow-lg">
                  Customize this template
                </button>
              </div>

            
              <div className="p-4 text-center text-white">
                <h3 className="text-lg font-bold">{template?.name}</h3>
                <p className="text-sm mt-2  ">
                  {template?.description}
                </p>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default ResumeSection;