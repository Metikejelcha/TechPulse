import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Home = ({ user }) => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentInputs, setCommentInputs] = useState({});
  const [expandedComments, setExpandedComments] = useState({});

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const res = await fetch("http://localhost:5000/api/news");
        const data = await res.json();
        setNews(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  const handleLike = async (articleId) => {
    if (!user) {
      alert("Please login to like articles!");
      return;
    }
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(
        `http://localhost:5000/api/news/${articleId}/like`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (res.ok) {
        const freshRes = await fetch("http://localhost:5000/api/news");
        const freshData = await freshRes.json();
        setNews(freshData);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCommentSubmit = async (articleId, e) => {
    e.preventDefault();
    if (!user) {
      alert("Please login to comment!");
      return;
    }
    const commentText = commentInputs[articleId]?.trim();
    if (!commentText) return;

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(
        `http://localhost:5000/api/news/${articleId}/comment`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ comment: commentText }),
        }
      );
      if (res.ok) {
        setCommentInputs({ ...commentInputs, [articleId]: "" });
        const freshRes = await fetch("http://localhost:5000/api/news");
        const freshData = await freshRes.json();
        setNews(freshData);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const toggleComments = (articleId) => {
    setExpandedComments((prev) => ({
      ...prev,
      [articleId]: !prev[articleId],
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50 flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 md:w-24 md:h-24 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin mx-auto mb-8"></div>
          <p className="text-xl md:text-3xl text-slate-600 font-semibold">
            Loading TechPulse...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50">
      {/* ✨ HERO SECTION */}
      <section className="pt-20 md:pt-24 lg:pt-28 pb-20 md:pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-700 bg-clip-text text-transparent mb-6 md:mb-8 leading-tight">
            Tech<span className="text-emerald-600">Pulse</span>
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl font-light text-slate-700 mb-12 max-w-3xl mx-auto leading-relaxed">
            Curated technology insights from industry experts
          </p>
          <div className="max-w-2xl mx-auto mb-12">
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-8">
              Welcome to{" "}
              <span className="font-bold text-slate-900">TechPulse</span> – your
              daily source for cutting-edge technology news, curated by experts
              and powered by community engagement.
            </p>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
              Like insightful articles, join lively discussions, and stay ahead
              of the tech curve.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto mb-16">
            <Link
              to="/login"
              className="group bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white px-10 py-4 rounded-3xl text-xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center space-x-3 h-16 hover:scale-[1.02]"
            >
              <span>Start Reading</span>
              <svg
                className="w-6 h-6 group-hover:translate-x-2 transition-all"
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
            <Link
              to="/signup"
              className="group bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white px-10 py-4 rounded-3xl text-xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 h-16 hover:scale-[1.02] flex items-center justify-center"
            >
              Join Community
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-white/30 max-w-xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-black text-emerald-600 mb-1">
                500+
              </div>
              <div className="text-sm text-slate-600 font-medium">Articles</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-black text-indigo-600 mb-1">
                2.5K+
              </div>
              <div className="text-sm text-slate-600 font-medium">Comments</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-black text-purple-600 mb-1">
                1.2K+
              </div>
              <div className="text-sm text-slate-600 font-medium">Likes</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-black text-slate-800 mb-1">
                50+
              </div>
              <div className="text-sm text-slate-600 font-medium">
                Contributors
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 📰 NEWS SECTION - EQUAL HEIGHT CARDS */}
      <section className="py-16 md:py-20 lg:py-24 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16 lg:mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-slate-900 to-emerald-700 bg-clip-text text-transparent mb-6">
              Latest TechPulse
            </h2>
            <p className="text-xl md:text-2xl lg:text-3xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Curated technology updates from TechPulse administrators
            </p>
          </div>

          {news.length === 0 ? (
            <div className="text-center py-24 md:py-32">
              <div className="w-32 h-32 md:w-40 md:h-40 mx-auto mb-12 bg-gradient-to-r from-slate-200 to-blue-200 rounded-3xl flex items-center justify-center shadow-2xl">
                <span className="text-5xl md:text-6xl">⚡️</span>
              </div>
              <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-6">
                No Updates Yet
              </h3>
              <p className="text-xl md:text-2xl lg:text-3xl text-slate-600 mb-12 max-w-2xl mx-auto">
                TechPulse administrators will share the latest tech insights
                soon!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
              {news.map((article) => {
                const articleId = article._id;
                return (
                  <article
                    key={articleId}
                    className="group bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-400 border border-white/70 overflow-hidden h-[820px] md:h-[900px] cursor-pointer flex flex-col" // ✅ FIXED HEIGHT
                  >
                    {/* IMAGE - Fixed height */}
                    <Link
                      to={`/news/${articleId}`}
                      className="block flex-shrink-0"
                    >
                      <div className="h-48 md:h-56 lg:h-64 overflow-hidden relative">
                        <img
                          src={
                            article.image ||
                            "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                          }
                          alt={article.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            e.target.src =
                              "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80";
                          }}
                        />
                      </div>
                    </Link>

                    {/* CONTENT - Takes remaining space equally */}
                    <div className="p-6 lg:p-8 flex-1 flex flex-col justify-between">
                      {/* Title + Description + Show More */}
                      <div className="space-y-3 mb-6">
                        {/* Title */}
                        <Link to={`/news/${articleId}`}>
                          <h3 className="text-xl md:text-2xl font-bold text-slate-900 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                            {article.title}
                          </h3>
                        </Link>

                        {/* 🔥 Description - EXACTLY 2 LINES */}
                        <div className="text-slate-600 text-sm leading-relaxed pr-1 line-clamp-2">
                          {article.description}
                        </div>

                        {/* 🔥 Show More Button */}
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            window.location.href = `/news/${articleId}`;
                          }}
                          className="text-emerald-600 hover:text-emerald-700 font-semibold text-xs flex items-center gap-1 w-full text-left p-1 rounded hover:bg-emerald-50 transition-all"
                        >
                          Show more ▼
                        </button>
                      </div>

                      {/* META INFO */}
                      <div className="flex items-center justify-between mb-6 text-sm md:text-base">
                        <span className="text-slate-500 font-medium">
                          {new Date(article.createdAt).toLocaleDateString()}
                        </span>
                        {/* <span className="text-2xl font-bold text-emerald-600">
                          {article.likes?.length || 0} ❤️
                        </span> */}
                      </div>

                      {/* LIKE BUTTON */}
                      <div className="mb-6">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleLike(articleId);
                          }}
                          disabled={!user}
                          className={`w-full flex items-center justify-center space-x-3 py-3 px-6 rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg ${
                            user
                              ? "bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-red-500/25 hover:shadow-2xl hover:scale-[1.02] hover:from-red-600 hover:to-pink-600"
                              : "bg-slate-200 text-slate-500 cursor-not-allowed"
                          }`}
                        >
                          <svg
                            className="w-6 h-6"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                            />
                          </svg>
                          <span>{article.likes?.length || 0} Likes</span>
                        </button>
                      </div>

                      {/* COMMENTS SECTION - Fixed space at bottom */}
                      <div className="space-y-3 flex-1 min-h-0">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleComments(articleId);
                          }}
                          className="w-full flex items-center justify-center space-x-2 py-3 px-4 text-slate-700 font-semibold hover:text-indigo-600 hover:bg-slate-50 rounded-2xl transition-all duration-200 border border-slate-200 text-sm"
                        >
                          <span
                            className={`transform transition-transform duration-300 ${
                              expandedComments[articleId] ? "rotate-180" : ""
                            }`}
                          >
                            💬
                          </span>
                          <span>
                            {expandedComments[articleId]
                              ? `Hide (${article.comments?.length || 0})`
                              : `Show (${article.comments?.length || 0})`}
                          </span>
                        </button>

                        {/* Collapsible Comments */}
                        <div
                          className={`overflow-hidden transition-all duration-500 ease-in-out ${
                            expandedComments[articleId]
                              ? "max-h-[200px] opacity-100 py-4"
                              : "max-h-0 opacity-0 p-0"
                          }`}
                        >
                          <div className="space-y-2 max-h-[180px] overflow-y-auto">
                            {article.comments?.length > 0 ? (
                              article.comments
                                .slice(0, 3)
                                .map((comment, idx) => (
                                  <div
                                    key={idx}
                                    className="flex space-x-3 p-3 bg-slate-50 rounded-xl border border-slate-100 text-sm"
                                  >
                                    <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-xs flex-shrink-0 shadow-md">
                                      {comment.user?.username
                                        ?.charAt(0)
                                        ?.toUpperCase() || "U"}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <p className="font-semibold text-slate-900 truncate text-xs">
                                        {comment.user?.username || "Anonymous"}
                                      </p>
                                      <p className="text-slate-700 text-xs leading-tight mt-1 line-clamp-2">
                                        {comment.comment}
                                      </p>
                                    </div>
                                  </div>
                                ))
                            ) : (
                              <p className="text-slate-500 text-xs italic text-center py-4 bg-slate-100 rounded-xl">
                                No comments yet. Be the first!
                              </p>
                            )}
                          </div>
                        </div>

                        {/* COMMENT FORM - Always visible at bottom */}
                        <form
                          onSubmit={(e) => handleCommentSubmit(articleId, e)}
                          className="flex flex-col sm:flex-row gap-2 pt-2 mt-auto"
                        >
                          <input
                            type="text"
                            value={commentInputs[articleId] || ""}
                            onChange={(e) =>
                              setCommentInputs({
                                ...commentInputs,
                                [articleId]: e.target.value,
                              })
                            }
                            placeholder={
                              user ? "Add a comment..." : "Login to comment..."
                            }
                            disabled={!user}
                            className={`flex-1 px-3 py-2 rounded-xl text-sm border-2 transition-all duration-300 focus:outline-none focus:ring-2 shadow-sm ${
                              user
                                ? "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/50 bg-white hover:shadow-md"
                                : "border-slate-200 bg-slate-100 cursor-not-allowed"
                            }`}
                          />
                          <button
                            type="submit"
                            disabled={
                              !user || !commentInputs[articleId]?.trim()
                            }
                            className={`w-full sm:w-auto px-6 py-2 rounded-xl font-bold text-sm transition-all duration-300 shadow-lg flex items-center justify-center ${
                              user && commentInputs[articleId]?.trim()
                                ? "bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-emerald-500/25 hover:shadow-xl hover:scale-[1.02]"
                                : "bg-slate-200 text-slate-500 cursor-not-allowed"
                            }`}
                          >
                            Post
                          </button>
                        </form>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
