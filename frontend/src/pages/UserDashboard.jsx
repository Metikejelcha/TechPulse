import React from "react";
import { Link } from "react-router-dom";

const UserDashboard = () => {
  return (
    <div className="min-h-screen py-24 bg-gradient-to-br from-indigo-50 to-emerald-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-20">
          <h1 className="text-6xl md:text-7xl font-black bg-gradient-to-r from-indigo-900 to-emerald-700 bg-clip-text text-transparent mb-8">
            TechPulse Feed
          </h1>
          <p className="text-2xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Stay updated with the latest tech insights from TechPulse admins
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-xl rounded-4xl shadow-2xl p-16 border border-white/50">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-6xl mb-8">📱</div>
              <h3 className="text-4xl font-bold text-slate-900 mb-6">
                Latest Updates
              </h3>
              <p className="text-xl text-slate-600 leading-relaxed">
                Browse curated technology news from TechPulse administrators
              </p>
            </div>
            <div>
              <Link
                to="/"
                className="group inline-flex items-center px-12 py-6 bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-xl font-bold rounded-4xl shadow-2xl hover:shadow-3xl hover:scale-[1.02] transition-all duration-300"
              >
                <span>View All Updates</span>
                <svg
                  className="w-6 h-6 ml-3 group-hover:translate-x-2 transition-all"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
