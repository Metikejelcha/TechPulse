import React, { useState, useEffect, useCallback } from "react";
import { useParams, Link } from "react-router-dom";

const NewsDetail = ({ user }) => {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showMoreComments, setShowMoreComments] = useState(false);

  const fetchArticle = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch(`http://localhost:5000/api/news/${id}`);
      if (!res.ok) throw new Error("Article not found");
      const data = await res.json();
      setArticle(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchArticle();
  }, [fetchArticle]);

  const handleLike = async () => {
    if (!user) {
      alert("Please login to like articles!");
      return;
    }
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/news/${id}/like`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        const updatedArticle = await res.json();
        setArticle(updatedArticle);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!user || !commentText.trim()) return;
    setSubmitting(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/news/${id}/comment`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ comment: commentText }),
      });
      if (res.ok) {
        setCommentText("");
        const updatedArticle = await res.json();
        setArticle(updatedArticle);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const shareArticle = () => {
    const url = `http://localhost:3000/news/${id}`;
    navigator.clipboard.writeText(url);
    alert("✅ Link copied!");
  };

  if (loading)
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-emerald-200 border-t-emerald-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-xl font-semibold text-slate-700">Loading...</p>
        </div>
      </div>
    );

  if (!article)
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50 flex items-center justify-center p-8">
        <div className="max-w-sm mx-auto bg-white rounded-2xl p-8 shadow-xl text-center">
          <span className="text-5xl mb-6 block">📄</span>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            Article Not Found
          </h2>
          <Link
            to="/"
            className="bg-emerald-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-emerald-600 transition-all"
          >
            ← Back to News
          </Link>
        </div>
      </div>
    );

  const visibleComments = showMoreComments
    ? article.comments || []
    : (article.comments || []).slice(0, 5);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Back Button - Mobile Optimized */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 mb-6 sm:mb-8 text-slate-700 hover:text-slate-900 font-medium text-base sm:text-lg py-2 px-4 rounded-xl bg-white/80 hover:bg-white shadow-sm border transition-all group"
        >
          <div className="w-2 h-2 rounded-full bg-slate-400 group-hover:bg-slate-900 transition-colors"></div>
          Back to News
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
          {/* LEFT: Image + Actions */}
          <div className="space-y-4 lg:space-y-6">
            {/* Hero Image - Responsive */}
            <div className="relative rounded-2xl overflow-hidden shadow-xl group bg-slate-200">
              <img
                src={
                  article.image ||
                  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=85"
                }
                alt={article.title}
                className="w-full h-72 sm:h-80 lg:h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.target.src =
                    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=85";
                }}
              />
              {/* Mobile Title Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent lg:hidden p-6 flex flex-col justify-end">
                <h1 className="text-xl sm:text-2xl font-bold text-white drop-shadow-lg leading-tight">
                  {article.title}
                </h1>
                <p className="text-slate-200 text-sm mt-1">
                  {new Date(article.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* Actions - Compact Responsive */}
            <div className="bg-white/90 backdrop-blur-sm p-5 sm:p-6 rounded-2xl shadow-lg border flex flex-col gap-3">
              <button
                onClick={handleLike}
                disabled={!user}
                className={`flex items-center justify-center gap-3 py-3 px-4 sm:px-6 rounded-xl font-semibold text-base sm:text-lg transition-all duration-300 shadow-md ${
                  user
                    ? "bg-gradient-to-r from-red-400 to-pink-500 text-white hover:shadow-lg hover:scale-[1.02]"
                    : "bg-slate-100 text-slate-500 cursor-not-allowed"
                }`}
              >
                <span className="text-lg sm:text-xl">❤️</span>
                <span>{article.likes?.length || 0} Likes</span>
              </button>

              <button
                onClick={shareArticle}
                className="flex items-center justify-center gap-3 py-3 px-4 sm:px-6 bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-xl font-semibold text-base sm:text-lg shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
              >
                <span>📤</span>
                <span>Share</span>
              </button>
            </div>
          </div>

          {/* RIGHT: Content + Comments - Responsive */}
          <div className="space-y-4 lg:space-y-6 lg:pt-4">
            {/* Article Content - Fixed Height Responsive */}
            <div className="bg-white/90 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-lg border h-72 sm:h-80 lg:h-96 overflow-hidden">
              <div className="prose prose-base sm:prose-lg max-w-none h-full overflow-y-auto scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-slate-100 pr-2 text-slate-800 leading-relaxed">
                <p className="line-clamp-15 sm:line-clamp-20">
                  {article.description}
                </p>
              </div>
            </div>

            {/* Comments Section - Compact Responsive */}
            {user && (
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border p-5 sm:p-6 lg:p-8 max-h-96 overflow-hidden">
                {/* Header */}
                <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-slate-200">
                  <span className="text-xl sm:text-2xl">💬</span>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                    Comments ({article.comments?.length || 0})
                  </h2>
                </div>

                {/* Comment Form - Compact */}
                <form
                  onSubmit={handleCommentSubmit}
                  className="mb-4 sm:mb-6 p-4 sm:p-5 bg-slate-50/80 rounded-xl border"
                >
                  <div className="flex items-start gap-2 sm:gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-xs sm:text-sm flex-shrink-0 mt-1">
                      {user.username?.charAt(0)?.toUpperCase() || "U"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <textarea
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        placeholder="Share your thoughts..."
                        rows={2}
                        disabled={submitting}
                        className="w-full p-3 sm:p-4 border border-slate-200 rounded-lg sm:rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400 text-sm sm:text-base leading-relaxed transition-all"
                      />
                      <button
                        type="submit"
                        disabled={submitting || !commentText.trim()}
                        className={`mt-2 sm:mt-3 w-full py-2.5 sm:py-3 px-4 rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base transition-all shadow-sm ${
                          commentText.trim() && !submitting
                            ? "bg-emerald-500 text-white hover:bg-emerald-600 hover:shadow-md hover:scale-[1.02]"
                            : "bg-slate-200 text-slate-500 cursor-not-allowed"
                        }`}
                      >
                        {submitting ? "Posting..." : "Post Comment"}
                      </button>
                    </div>
                  </div>
                </form>

                {/* Comments List - Scrollable Responsive */}
                <div className="space-y-3 sm:space-y-4 max-h-48 sm:max-h-56 lg:max-h-64 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-slate-100 pr-1 sm:pr-2">
                  {visibleComments.length > 0 ? (
                    visibleComments.map((comment, idx) => (
                      <div
                        key={idx}
                        className="flex gap-2 sm:gap-3 p-3 sm:p-4 bg-slate-50/70 hover:bg-white hover:shadow-sm rounded-lg sm:rounded-xl transition-all border hover:border-slate-200"
                      >
                        <div className="w-8 h-8 sm:w-9 sm:h-9 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-md sm:rounded-lg flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                          {comment.user?.username?.charAt(0)?.toUpperCase() ||
                            "U"}
                        </div>
                        <div className="flex-1 min-w-0 py-1">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2 mb-1 sm:mb-2">
                            <h4 className="font-semibold text-slate-900 text-xs sm:text-sm truncate">
                              {comment.user?.username || "Anonymous"}
                            </h4>
                            <span className="text-xs sm:text-sm text-slate-500 mt-1 sm:mt-0">
                              {new Date(comment.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed line-clamp-2">
                            {comment.comment}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 sm:py-10 text-slate-500 text-sm">
                      <span className="text-xl sm:text-2xl block mb-2">💬</span>
                      No comments yet
                    </div>
                  )}
                </div>

                {/* Show More - Compact */}
                {article.comments?.length > 5 && (
                  <div className="text-center pt-3 sm:pt-4 mt-2">
                    <button
                      onClick={() => setShowMoreComments(!showMoreComments)}
                      className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-indigo-500 to-blue-500 text-white font-semibold text-xs sm:text-sm rounded-lg sm:rounded-xl shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-200 flex items-center gap-1.5 sm:gap-2 mx-auto"
                    >
                      <span>
                        {showMoreComments
                          ? `Show Less (${article.comments.length - 5})`
                          : `Show More (+${article.comments.length - 5})`}
                      </span>
                      <span
                        className={`text-xs sm:text-sm transition-transform duration-200 ${
                          showMoreComments ? "rotate-180" : ""
                        }`}
                      >
                        ▼
                      </span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsDetail;
