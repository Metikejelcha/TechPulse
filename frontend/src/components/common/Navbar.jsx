import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Navbar = ({ user, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setIsMobileMenuOpen(false);
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const isAdmin = user?.role === "admin";

  return (
    <nav className="bg-white/90 backdrop-blur-2xl shadow-2xl border-b border-white/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 relative">
          {/* TechPulse Logo - HERO COLORS */}
          <Link
            to="/"
            className="flex items-center space-x-3"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-emerald-600 rounded-2xl flex items-center justify-center shadow-xl border border-white/50">
              <span className="text-2xl font-bold text-white">⚡️</span>
            </div>
            <div>
              <span className="text-3xl font-black leading-tight block">
                <span className="bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-700 bg-clip-text text-transparent">
                  Tech
                </span>
                <span className="text-emerald-600 font-black">Pulse</span>
              </span>
              <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wider block -mt-1">
                Tech Updates
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                {/* USER: Only Home + Logout */}
                {!isAdmin ? (
                  <>
                    <Link
                      to="/"
                      className="text-xl font-semibold text-slate-700 hover:text-indigo-600 px-4 py-2 rounded-2xl hover:bg-indigo-50 transition-all duration-200"
                    >
                      Home
                    </Link>
                    <button
                      onClick={() => {
                        onLogout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="text-xl font-semibold text-rose-600 hover:text-rose-700 px-4 py-2 rounded-2xl hover:bg-rose-50 transition-all duration-200"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  /* ADMIN: Home + Dashboard + Logout */
                  <>
                    <Link
                      to="/"
                      className="text-xl font-semibold text-slate-700 hover:text-indigo-600 px-4 py-2 rounded-2xl hover:bg-indigo-50 transition-all duration-200"
                    >
                      Home
                    </Link>
                    <Link
                      to="/dashboard"
                      className="text-xl font-semibold text-slate-700 hover:text-indigo-600 px-4 py-2 rounded-2xl hover:bg-indigo-50 transition-all duration-200"
                    >
                      Dashboard
                    </Link>
                    <button
                      onClick={() => {
                        onLogout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="text-xl font-semibold text-rose-600 hover:text-rose-700 px-4 py-2 rounded-2xl hover:bg-rose-50 transition-all duration-200"
                    >
                      Logout
                    </button>
                  </>
                )}
              </div>
            ) : (
              /* NON-USER: Login + Get Started */
              <>
                <Link
                  to="/login"
                  className="text-xl font-semibold text-slate-700 hover:text-indigo-600 px-6 py-3 rounded-3xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-emerald-700 text-white px-8 py-3 rounded-3xl shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger button */}
          <button
            className="md:hidden p-2 -m-2 rounded-2xl hover:bg-slate-100 transition-all duration-200 relative z-50"
            onClick={(e) => {
              e.stopPropagation();
              toggleMobileMenu();
            }}
          >
            <svg
              className={`w-8 h-8 text-slate-700 transition-all duration-300 ${
                isMobileMenuOpen ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                className={`transition-all duration-300 ${
                  isMobileMenuOpen ? "opacity-0 rotate-90" : "opacity-100"
                }`}
                d="M4 6h16M4 12h16M4 18h16"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                className={`transition-all duration-300 absolute ${
                  isMobileMenuOpen
                    ? "opacity-100 rotate-90"
                    : "opacity-0 -rotate-90"
                }`}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <div
          className={`md:hidden absolute top-20 right-4 w-80 bg-white/95 backdrop-blur-2xl shadow-2xl border border-white/50 rounded-3xl overflow-hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen
              ? "translate-y-0 opacity-100 scale-100 max-h-[500px]"
              : "translate-y-4 opacity-0 scale-95 max-h-0"
          }`}
        >
          {user ? (
            <div className="py-6 px-6 space-y-4">
              {/* USER: Only Home + Logout */}
              {!isAdmin ? (
                <>
                  <Link
                    to="/"
                    className="block w-full text-xl font-semibold text-slate-700 hover:text-indigo-600 px-6 py-4 rounded-2xl hover:bg-indigo-50 transition-all duration-200 border-l-4 border-transparent hover:border-indigo-500"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Home
                  </Link>

                  <button
                    onClick={() => {
                      onLogout();
                      setIsMobileMenuOpen(false);
                    }}
                    className="block w-full text-xl font-semibold text-rose-600 hover:text-rose-700 px-6 py-4 rounded-2xl hover:bg-rose-50 transition-all duration-200 border-l-4 border-transparent hover:border-rose-500 text-left"
                  >
                    Logout
                  </button>
                </>
              ) : (
                /* ADMIN: Home + Dashboard + Logout */
                <>
                  <Link
                    to="/"
                    className="block w-full text-xl font-semibold text-slate-700 hover:text-indigo-600 px-6 py-4 rounded-2xl hover:bg-indigo-50 transition-all duration-200 border-l-4 border-transparent hover:border-indigo-500"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Home
                  </Link>

                  <Link
                    to="/dashboard"
                    className="block w-full text-xl font-semibold text-slate-700 hover:text-indigo-600 px-6 py-4 rounded-2xl hover:bg-indigo-50 transition-all duration-200 border-l-4 border-transparent hover:border-indigo-500"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Dashboard
                  </Link>

                  <button
                    onClick={() => {
                      onLogout();
                      setIsMobileMenuOpen(false);
                    }}
                    className="block w-full text-xl font-semibold text-rose-600 hover:text-rose-700 px-6 py-4 rounded-2xl hover:bg-rose-50 transition-all duration-200 border-l-4 border-transparent hover:border-rose-500 text-left"
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          ) : (
            /* NON-USER: Login + Get Started */
            <div className="py-6 px-6 space-y-4">
              <Link
                to="/login"
                className="block w-full text-xl font-semibold text-slate-700 hover:text-indigo-600 px-6 py-4 rounded-3xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="block w-full text-xl font-bold bg-gradient-to-r from-emerald-600 to-emerald-700 text-white px-6 py-4 rounded-3xl shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
