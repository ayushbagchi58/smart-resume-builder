import React, { useState } from "react";
import { Menu, X, ChevronDown, User, LayoutDashboard } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../Redux/Slice/authSlice"; 
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AdminLogout } from "../Redux/Slice/adminAuthSlice";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { isAuthenticated: isAdminAuthenticated } = useSelector((state) => state.adminAuth);
  const dispatch = useDispatch(); 
  const navigate = useNavigate();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Resume", dropdown: true, path: "/resume" },
    { name: "Cover Letter", path: "/coverletter" },
    { name: "Pricing", path: "/pricing" },
  ];

  const handleLogout = async () => {
    dispatch(logoutUser()); 
    toast.success("Logged out successfully");
    setDropdownOpen(false);
    navigate("/login");
  };

  const handleAdminLogout = () => {
    dispatch(AdminLogout());
    toast.success("Admin logged out successfully");
    setDropdownOpen(false);
    navigate("/adminlogin");
  };

  return (
    <header className="shadow-sm sticky top-0 bg-white z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <div className="ml-8">
          <img src="/images/sitelogo.svg" alt="Logo" className="h-10 w-auto" />
        </div>

       
        <nav className="hidden md:flex items-center space-x-8 ml-8">
          {navLinks.map((link, index) => (
            <Link
              key={index}
              to={link.path}
              className="flex items-center gap-1 text-gray-700 hover:text-orange-500 font-medium transition"
            >
              {link.name}
              {link.dropdown && <ChevronDown size={16} />}
            </Link>
          ))}
        </nav>

        
        <div className="hidden md:flex items-center gap-4 mr-8 relative">
         
          {isAdminAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!isDropdownOpen)}
                className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 flex items-center justify-center text-white font-semibold shadow-lg"
              >
                A
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border rounded-xl shadow-lg py-2 z-50 animate-fade-in">
                  <Link
                    to="/dashboard"
                    className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-orange-100 transition"
                    onClick={() => setDropdownOpen(false)}
                  >
                    <LayoutDashboard size={16} /> Dashboard
                  </Link>
                  <button
                    onClick={handleAdminLogout}
                    className="flex items-center gap-2 w-full text-left px-4 py-2 text-gray-700 hover:bg-orange-100 transition"
                  >
                    <X size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : !isAuthenticated ? (
            <>
              <Link
                to="/admin"
                className="border border-pink-400 px-6 py-2 rounded-full text-sm font-semibold text-gray-800 hover:text-pink-500 hover:border-pink-500 transition"
              >
                Admin Panel
              </Link>

              <Link
                to="/login"
                className="bg-gradient-to-r from-pink-500 to-orange-500 text-white px-6 py-2 rounded-full text-sm font-semibold shadow hover:opacity-90 transition"
              >
                Log in
              </Link>
              <Link
                to="/createaccount"
                className="border border-orange-400 px-6 py-2 rounded-full text-sm font-semibold text-gray-800 hover:text-orange-500 hover:border-orange-500 transition"
              >
                Create Now
              </Link>
            </>
          ) : (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!isDropdownOpen)}
                className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center text-white font-semibold"
              >
                {user?.name ? user.name[0].toUpperCase() : "U"}
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border rounded-xl shadow-lg py-2 z-50">
                  <Link
                    to="/myprofile"
                    className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-orange-100"
                  >
                    <User size={16} /> Create Profile
                  </Link>
                  <Link
                    to="/viewprofile"
                    className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-orange-100"
                  >
                    <User size={16} /> View Profile
                  </Link>
                  <Link
                    to="/careerCraft"
                    className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-orange-100"
                  >
                    <LayoutDashboard size={16} /> Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 w-full text-left px-4 py-2 text-gray-700 hover:bg-orange-100"
                  >
                    <X size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

       
        <button
          className="md:hidden text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

    
      {isOpen && (
        <div className="md:hidden px-6 pb-6 space-y-4 bg-white border-t">
          {navLinks.map((link, index) => (
            <Link
              key={index}
              to={link.path}
              className="block text-gray-700 hover:text-orange-500 font-medium transition"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}

          <div className="border-t pt-4">
            {!isAuthenticated && !isAdminAuthenticated ? (
              <div className="flex flex-col gap-3">
                <Link
                  to="/admin"
                  className="border border-pink-400 text-center px-6 py-2 rounded-full text-sm font-semibold text-gray-800 hover:text-pink-500 hover:border-pink-500 transition"
                  onClick={() => setIsOpen(false)}
                >
                  Admin Panel
                </Link>

                <Link
                  to="/login"
                  className="bg-gradient-to-r from-pink-500 to-orange-500 text-white text-center px-6 py-2 rounded-full text-sm font-semibold shadow hover:opacity-90 transition"
                  onClick={() => setIsOpen(false)}
                >
                  Log in
                </Link>
                <Link
                  to="/createaccount"
                  className="border border-orange-400 text-center px-6 py-2 rounded-full text-sm font-semibold text-gray-800 hover:text-orange-500 hover:border-orange-500 transition"
                  onClick={() => setIsOpen(false)}
                >
                  Create Now
                </Link>
              </div>
            ) : isAdminAuthenticated ? (
              <div className="flex flex-col gap-2">
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-orange-100 rounded-lg"
                  onClick={() => setIsOpen(false)}
                >
                  <LayoutDashboard size={16} /> Dashboard
                </Link>
                <button
                  onClick={() => {
                    handleAdminLogout();
                    setIsOpen(false);
                  }}
                  className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-orange-100 rounded-lg"
                >
                  <X size={16} /> Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <Link
                  to="/myprofile"
                  className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-orange-100 rounded-lg"
                  onClick={() => setIsOpen(false)}
                >
                  <User size={16} /> My Profile
                </Link>
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-orange-100 rounded-lg"
                  onClick={() => setIsOpen(false)}
                >
                  <LayoutDashboard size={16} /> Dashboard
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-orange-100 rounded-lg"
                >
                  <X size={16} /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
