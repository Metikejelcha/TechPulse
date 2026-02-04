import React, { useState, useEffect } from "react";

const AdminDashboard = () => {
  const [news, setNews] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
  });
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [activeTab, setActiveTab] = useState("create");

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/news", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setNews(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const token = localStorage.getItem("token");
    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `http://localhost:5000/api/news/${editingId}`
      : "http://localhost:5000/api/news";

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert(editingId ? "News updated! 🎉" : "News published! 🎉");
        setFormData({ title: "", description: "", image: "" });
        setEditingId(null);
        fetchNews();
      } else {
        const error = await res.json();
        alert(error.msg || error.message || "Publish failed!");
      }
    } catch (err) {
      console.error(err);
      alert("Network error. Check if backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (article) => {
    setFormData({
      title: article.title,
      description: article.description,
      image: article.image || "",
    });
    setEditingId(article._id);
    setActiveTab("create");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this news article?")) return;

    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`http://localhost:5000/api/news/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        fetchNews();
      }
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50">
      {/* HEADER */}
      <header className="bg-white/90 backdrop-blur-xl sticky top-0 z-50 border-b border-white/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl">
                <span className="text-2xl font-bold">⚡️</span>
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-slate-900 via-indigo-900 to-emerald-900 bg-clip-text text-transparent leading-tight">
                  TechPulse Admin
                </h1>
                <p className="text-slate-600 text-lg mt-1 hidden sm:block">
                  Curate technology updates • {news.length} articles published
                </p>
              </div>
            </div>
            <span className="px-6 py-3 bg-emerald-100 text-emerald-800 rounded-2xl text-lg font-bold border border-emerald-200">
              👑 Admin Mode
            </span>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* TABS */}
        <div className="flex flex-col sm:flex-row bg-white/90 backdrop-blur-xl rounded-3xl p-1 mb-12 shadow-2xl border border-white/50">
          <button
            onClick={() => setActiveTab("create")}
            className={`flex-1 py-6 px-6 sm:px-8 rounded-2xl font-bold text-xl transition-all duration-300 ${
              activeTab === "create"
                ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-2xl shadow-emerald-500/25 scale-105"
                : "text-slate-700 hover:text-slate-900 hover:bg-white/60 hover:shadow-lg hover:scale-[1.02]"
            }`}
          >
            ➕ Create New Article
          </button>
          <button
            onClick={() => setActiveTab("manage")}
            className={`flex-1 py-6 px-6 sm:px-8 rounded-2xl font-bold text-xl transition-all duration-300 ${
              activeTab === "manage"
                ? "bg-gradient-to-r from-indigo-500 to-blue-600 text-white shadow-2xl shadow-indigo-500/25 scale-105"
                : "text-slate-700 hover:text-slate-900 hover:bg-white/60 hover:shadow-lg hover:scale-[1.02]"
            }`}
          >
            📋 Manage News ({news.length})
          </button>
        </div>

        {/* CREATE FORM */}
        {activeTab === "create" && (
          <div className="bg-white/95 backdrop-blur-xl rounded-4xl shadow-2xl p-8 lg:p-12 mb-16 border border-white/70">
            <div className="text-center mb-12">
              <h2 className="text-4xl lg:text-5xl font-black bg-gradient-to-r from-slate-900 via-indigo-900 to-emerald-900 bg-clip-text text-transparent mb-4">
                {editingId ? "✏️ Edit Article" : "📰 Publish New Article"}
              </h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Share the latest tech insights with TechPulse users worldwide
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              <div className="space-y-6">
                <div>
                  <label className="block text-xl font-bold text-slate-800 mb-4">
                    Article Title
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    className="w-full p-6 text-xl border-2 border-slate-200 rounded-3xl focus:ring-4 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300 shadow-xl hover:shadow-2xl bg-white/60 backdrop-blur-sm"
                    placeholder="Enter compelling news title..."
                    required
                  />
                </div>

                <div>
                  <label className="block text-xl font-bold text-slate-800 mb-4">
                    Featured Image (Optional)
                  </label>
                  <input
                    type="url"
                    value={formData.image}
                    onChange={(e) =>
                      setFormData({ ...formData, image: e.target.value })
                    }
                    className="w-full p-6 text-xl border-2 border-slate-200 rounded-3xl focus:ring-4 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-300 shadow-xl hover:shadow-2xl bg-white/60 backdrop-blur-sm"
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>
              </div>

              <div>
                <label className="block text-xl font-bold text-slate-800 mb-4">
                  Article Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={6}
                  className="w-full p-6 text-xl border-2 border-slate-200 rounded-3xl focus:ring-4 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 shadow-xl hover:shadow-2xl bg-white/60 backdrop-blur-sm resize-vertical min-h-[160px]"
                  placeholder="Write detailed tech news description..."
                  required
                />
              </div>

              <div className="lg:col-span-2 flex flex-col sm:flex-row gap-4 pt-6">
                <button
                  type="submit"
                  disabled={
                    loading ||
                    !formData.title.trim() ||
                    !formData.description.trim()
                  }
                  className="flex-1 bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 text-white py-8 px-12 rounded-4xl font-black text-2xl shadow-2xl hover:shadow-3xl hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3 group"
                >
                  {loading ? (
                    <>
                      <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin group-hover:animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : editingId ? (
                    " Update Article"
                  ) : (
                    " Publish Article"
                  )}
                </button>

                {editingId && (
                  <button
                    type="button"
                    onClick={() => {
                      setFormData({ title: "", description: "", image: "" });
                      setEditingId(null);
                    }}
                    className="px-12 py-8 bg-gradient-to-r from-slate-200 to-slate-300 text-slate-800 rounded-4xl font-bold text-xl shadow-xl hover:shadow-2xl hover:from-slate-300 hover:to-slate-400 hover:scale-105 transition-all duration-300 flex items-center justify-center"
                  >
                    ❌ Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        )}

        {/* NEWS GRID */}
        {activeTab === "manage" && (
          <div className="space-y-8">
            {news.length === 0 ? (
              <div className="text-center py-32">
                <div className="w-32 h-32 mx-auto mb-12 bg-gradient-to-r from-slate-200 to-indigo-200 rounded-4xl flex items-center justify-center shadow-2xl">
                  <span className="text-5xl">📰</span>
                </div>
                <h2 className="text-5xl lg:text-6xl font-black text-slate-900 mb-6 bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                  No News Articles
                </h2>
                <p className="text-2xl text-slate-600 mb-12 max-w-2xl mx-auto">
                  Create your first TechPulse update using the Create tab above!
                </p>
                <button
                  onClick={() => setActiveTab("create")}
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-12 py-6 rounded-3xl text-xl font-bold shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300"
                >
                  Create First Article
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6 lg:gap-8">
                {news.map((article, index) => (
                  <div
                    key={article._id}
                    className="group bg-white/95 backdrop-blur-xl rounded-4xl shadow-2xl hover:shadow-3xl hover:-translate-y-3 transition-all duration-500 border border-white/70 overflow-hidden cursor-pointer"
                  >
                    <div className="h-56 lg:h-64 overflow-hidden relative">
                      <img
                        src={
                          article.image ||
                          "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                        }
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    <div className="p-6 lg:p-8">
                      <h3 className="text-xl lg:text-2xl font-bold text-slate-900 mb-4 line-clamp-2 group-hover:text-indigo-600 transition-all duration-300">
                        {article.title}
                      </h3>
                      <p className="text-slate-600 mb-6 line-clamp-3 text-base lg:text-lg leading-relaxed">
                        {article.description}
                      </p>

                      <div className="flex items-center justify-between pt-6 border-t border-slate-200">
                        <div className="flex gap-3">
                          <button
                            onClick={() => handleEdit(article)}
                            className="px-5 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center space-x-2 text-sm"
                          >
                            <span> Edit</span>
                          </button>
                          <button
                            onClick={() => handleDelete(article._id)}
                            className="px-5 py-3 bg-gradient-to-r from-red-500 to-rose-600 text-white rounded-2xl font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center space-x-2 text-sm"
                          >
                            <span> Delete</span>
                          </button>
                        </div>
                        <div className="text-right">
                          <p className="text-xs lg:text-sm text-slate-500 font-medium">
                            {new Date(article.createdAt).toLocaleDateString()}
                          </p>
                          <p className="text-xl lg:text-2xl font-bold text-emerald-600 mt-1">
                            ❤️{article.likes?.length || 0}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
