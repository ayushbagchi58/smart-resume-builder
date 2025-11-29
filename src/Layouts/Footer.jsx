import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="w-full bg-[#111111] text-gray-200 relative overflow-hidden">
      <svg
        className="absolute inset-0 -z-10 w-full h-full opacity-6"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1200 300"
        aria-hidden
      >
        <path
          d="M0 200 C250 100 400 300 700 150 C1000 0 1200 120 1400 80"
          stroke="#ffffff"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M0 260 C200 180 450 320 700 220 C950 120 1150 180 1400 160"
          stroke="#ffffff"
          strokeWidth="1"
          fill="none"
        />
      </svg>

      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
         
          <div className="md:flex-1">
            <h2 className="text-3xl md:text-4xl font-semibold text-white">
              Career Craft
            </h2>
            <p className="mt-3 text-gray-400 max-w-xl leading-relaxed">
              Craft your perfect resume with expert guidance — seamlessly build,
              impress, and succeed.
            </p>

           
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:space-x-4 gap-4">
              <div className="relative rounded-full bg-gradient-to-r from-orange-400 to-pink-500 p-[2px]">
                <input
                  aria-label="Email"
                  type="email"
                  placeholder="Enter Your Email"
                  className="w-full bg-[#111111] rounded-full py-3 px-5 placeholder:text-gray-500 text-white focus:outline-none"
                />
              </div>

              <button
                className="rounded-full px-8 py-3 text-white font-medium bg-gradient-to-r from-orange-400 via-pink-500 to-pink-400 shadow-md hover:from-orange-500 hover:to-orange-400 transition "
                aria-label="Subscribe"
              >
                Subscribe
              </button>
            </div>

            
            <div className="mt-6 flex items-center gap-4">
              <Link
                to="#"
                aria-label="Twitter"
                className="inline-block p-[2px] rounded-full bg-gradient-to-r from-orange-400 to-pink-500 group"
              >
                <button className="bg-[#111111] w-12 h-12 rounded-full flex items-center justify-center border border-[#262626] group-hover:ring-2 group-hover:ring-orange-500 transition">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M18 6L6 18"
                      stroke="white"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M6 6L18 18"
                      stroke="white"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </Link>

              <Link
                to="#"
                aria-label="Instagram"
                className="inline-block p-[2px] rounded-full bg-gradient-to-r from-orange-400 to-pink-500 group"
              >
                <button className="bg-[#111111] w-12 h-12 rounded-full flex items-center justify-center border border-[#262626] group-hover:ring-2 group-hover:ring-orange-500 transition">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      x="4"
                      y="4"
                      width="16"
                      height="16"
                      rx="4"
                      stroke="white"
                      strokeWidth="1.6"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="3"
                      stroke="white"
                      strokeWidth="1.6"
                    />
                    <circle cx="17.5" cy="6.5" r="0.6" fill="white" />
                  </svg>
                </button>
              </Link>

              <Link
                to="#"
                aria-label="Facebook"
                className="inline-block p-[2px] rounded-full bg-gradient-to-r from-orange-400 to-pink-500 group"
              >
                <button className="bg-[#111111] w-12 h-12 rounded-full flex items-center justify-center border border-[#262626] group-hover:ring-2 group-hover:ring-orange-500 transition">
                  <svg
                    width="12"
                    height="16"
                    viewBox="0 0 12 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M7.2 16V9.6H9.6L10.2 7.2H7.2V5.6c0-.8.4-1.6 1.6-1.6h1.2V2.4A15 15 0 0 0 8.6 2c-2 0-3.4 1.2-3.4 3.6V7.2H4V9.6h1.2V16h2"
                      stroke="white"
                      strokeWidth="0.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </Link>

              <Link
                to="#"
                aria-label="More"
                className="inline-block p-[2px] rounded-full bg-gradient-to-r from-orange-400 to-pink-500 group"
              >
                <button className="bg-[#111111] w-12 h-12 rounded-full flex items-center justify-center border border-[#262626] group-hover:ring-2 group-hover:ring-orange-500 transition">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 2l7 4v8l-7 4-7-4V6l7-4z"
                      stroke="white"
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </Link>
            </div>

            <div className="mt-6 text-gray-300 text-lg">
              Delhi | Mumbai | Bengaluru | Chennai
            </div>
          </div>

        
          <div className="grid grid-cols-3 gap-6 text-sm">
            <div>
              <h3 className="text-xs text-gray-300 font-semibold tracking-wider uppercase">
                COMPANY
              </h3>
              <ul className="mt-4 space-y-3 text-gray-400">
                <li>
                  <Link to="#" className="hover:text-orange-500 transition">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="#" className="hover:text-orange-500 transition">
                    Press
                  </Link>
                </li>
                <li>
                  <Link to="#" className="hover:text-orange-500 transition">
                    Affiliates
                  </Link>
                </li>
                <li>
                  <Link to="#" className="hover:text-orange-500 transition">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link to="#" className="hover:text-orange-500 transition">
                    Reviews
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs text-gray-300 font-semibold tracking-wider uppercase">
                Support
              </h3>
              <ul className="mt-4 space-y-3 text-gray-400">
                <li>
                  <Link to="#" className="hover:text-orange-500 transition">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="#" className="hover:text-orange-500 transition">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link to="#" className="hover:text-orange-500 transition">
                    Accessibility
                  </Link>
                </li>
                <li>
                  <Link to="#" className="hover:text-orange-500 transition">
                    Affiliates
                  </Link>
                </li>
                <li>
                  <Link to="#" className="hover:text-orange-500 transition">
                    Press cover
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs text-gray-300 font-semibold tracking-wider uppercase">
                LEGAL
              </h3>
              <ul className="mt-4 space-y-3 text-gray-400">
                <li>
                  <Link to="#" className="hover:text-orange-500 transition">
                    AML Policy
                  </Link>
                </li>
                <li>
                  <Link to="#" className="hover:text-orange-500 transition">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="#" className="hover:text-orange-500 transition">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link to="#" className="hover:text-orange-500 transition">
                    Cookie Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <hr className="border-t border-[#2a2a2a] mt-10" />
        <div className="mt-4 text-xs text-gray-400">
          © 2021 Coino. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
