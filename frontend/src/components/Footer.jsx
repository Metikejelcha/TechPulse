import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-indigo-900/50 to-slate-900/90 backdrop-blur-xl border-t border-white/10 relative overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 py-16 lg:py-24">
          {/* Logo & Company Info */}
          <div className="space-y-6 lg:col-span-1">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-all duration-300 border border-white/20">
                <span className="text-2xl font-bold text-white drop-shadow-lg">
                  ⚡️
                </span>
              </div>
              <div>
                <h3 className="text-2xl lg:text-3xl font-black bg-gradient-to-r from-white to-emerald-100 bg-clip-text text-transparent leading-tight">
                  Tech<span className="text-emerald-400">Pulse</span>
                </h3>
                <p className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">
                  Tech Updates
                </p>
              </div>
            </Link>

            <p className="text-slate-300 leading-relaxed text-sm max-w-sm">
              Stay ahead of the tech curve with curated insights from industry
              experts.
            </p>

            {/* Social Icons */}
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 tracking-tight">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "Dashboard", href: "/dashboard" },
                { label: "Login", href: "/login" },
                { label: "Sign Up", href: "/signup" },
              ].map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.href}
                    className="text-slate-300 hover:text-emerald-400 font-medium text-sm transition-all duration-200 hover:translate-x-2 flex items-center group"
                  >
                    <span className="w-1 h-1 bg-emerald-400 rounded-full mr-3 scale-0 group-hover:scale-100 transition-transform duration-200"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 tracking-tight">
              Platform
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Features", href: "#" },
                { label: "How it Works", href: "#" },
                { label: "Pricing", href: "#" },
                { label: "API", href: "#" },
              ].map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-slate-300 hover:text-emerald-400 font-medium text-sm transition-all duration-200 hover:translate-x-2 flex items-center group"
                  >
                    <span className="w-1 h-1 bg-emerald-400 rounded-full mr-3 scale-0 group-hover:scale-100 transition-transform duration-200"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 tracking-tight">
              Company
            </h4>
            <ul className="space-y-3">
              {[
                { label: "About", href: "#" },
                { label: "Careers", href: "#" },
                { label: "Privacy", href: "#" },
                { label: "Terms", href: "#" },
              ].map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-slate-300 hover:text-emerald-400 font-medium text-sm transition-all duration-200 hover:translate-x-2 flex items-center group"
                  >
                    <span className="w-1 h-1 bg-emerald-400 rounded-full mr-3 scale-0 group-hover:scale-100 transition-transform duration-200"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 pb-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-slate-400 text-sm md:text-base font-medium">
              © 2026 TechPulse. Built with care for tech enthusiasts.
            </p>

            <div className="flex flex-wrap gap-2 items-center text-sm text-slate-400">
              <span>Made with</span>
              <div className="flex items-center space-x-1">
                <span className="text-emerald-400 text-lg animate-pulse">
                  ⚡️
                </span>
                <span className="text-xs font-mono bg-white/10 px-2 py-1 rounded-full backdrop-blur-sm">
                  React
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
