import React from "react";
import { Link } from "react-router-dom";

const Header = ({ user }) => (
  <header className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 text-white shadow-2xl sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center py-6">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
            <span className="text-2xl">📰</span>
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-black bg-gradient-to-r from-white to-slate-200 bg-clip-text text-transparent">
              NewsCo
            </h1>
            <p className="text-sm text-slate-300 font-medium">
              Company Updates
            </p>
          </div>
        </Link>

        {/* Search + Actions */}
        <div className="flex items-center space-x-6">
          <div className="hidden md:flex items-center bg-white/10 backdrop-blur-sm px-6 py-3 rounded-3xl border border-white/20 w-80 group">
            <svg
              className="w-5 h-5 text-slate-300 mr-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search news articles..."
              className="bg-transparent outline-none text-white placeholder-slate-400 w-full text-sm"
            />
          </div>

          {/* Stats */}
          <div className="hidden lg:flex items-center bg-white/10 backdrop-blur-sm px-6 py-3 rounded-2xl border border-white/20 space-x-6">
            <span className="text-sm font-semibold">
              📊 {news.length} Articles
            </span>
            <span className="text-sm font-semibold">👥 12K Readers</span>
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center space-x-3">
            {!user ? (
              <>
                <Link
                  to="/login"
                  className="px-6 py-3 bg-white/20 backdrop-blur-sm text-white font-bold rounded-2xl border border-white/30 hover:bg-white/30 transition-all duration-300"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/dashboard"
                  className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                >
                  Dashboard
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  </header>
);

export default Header;
