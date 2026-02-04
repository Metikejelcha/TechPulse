import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // ✅ Only useNavigate needed

const Profile = ({ user }) => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    bio: "",
    avatar: "",
  });
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    fetchProfile();
  }, [user, navigate]);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/users/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setProfile(data);
      setFormData({
        name: data.name || "",
        email: data.email || "",
        bio: data.bio || "",
        avatar: data.avatar || "",
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/users/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setEditing(false);
        fetchProfile();
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-emerald-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto mb-8"></div>
          <p className="text-xl text-slate-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-24 bg-gradient-to-br from-indigo-50 via-blue-50 to-emerald-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* PROFILE HEADER */}
        <div className="text-center mb-20">
          <h1 className="text-6xl font-black bg-gradient-to-r from-indigo-900 to-emerald-700 bg-clip-text text-transparent mb-6">
            My Profile
          </h1>
          <p className="text-2xl text-slate-600 max-w-2xl mx-auto">
            Manage your TechPulse account and personalize your experience
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* PROFILE CARD */}
          <div className="lg:col-span-1">
            <div className="bg-white/90 backdrop-blur-sm rounded-4xl shadow-2xl p-10 border border-white/50 text-center group hover:shadow-3xl transition-all duration-300">
              <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
                <span className="text-4xl font-black text-white">
                  {profile?.name?.charAt(0)?.toUpperCase() || "U"}
                </span>
              </div>
              <h2 className="text-4xl font-black text-slate-900 mb-4">
                {profile?.name}
              </h2>
              <p className="text-xl text-slate-600 mb-2">{profile?.email}</p>
              <p className="text-lg text-slate-500 mb-8">
                {profile?.bio || "Tech enthusiast sharing insights"}
              </p>

              {!editing && (
                <button
                  onClick={() => setEditing(true)}
                  className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-4 px-8 rounded-3xl font-bold text-xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300"
                >
                  Edit Profile
                </button>
              )}
            </div>
          </div>

          {/* EDIT FORM */}
          <div className="lg:col-span-2">
            {editing && (
              <div className="bg-white/90 backdrop-blur-sm rounded-4xl shadow-2xl p-10 border border-white/50">
                <form onSubmit={handleUpdate} className="space-y-6">
                  <div>
                    <label className="block text-xl font-bold text-slate-700 mb-4">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full p-5 text-xl border-2 border-slate-200 rounded-3xl focus:ring-4 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 shadow-lg"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xl font-bold text-slate-700 mb-4">
                      Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full p-5 text-xl border-2 border-slate-200 rounded-3xl focus:ring-4 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 shadow-lg"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xl font-bold text-slate-700 mb-4">
                      Bio
                    </label>
                    <textarea
                      value={formData.bio}
                      onChange={(e) =>
                        setFormData({ ...formData, bio: e.target.value })
                      }
                      rows={4}
                      className="w-full p-5 text-xl border-2 border-slate-200 rounded-3xl focus:ring-4 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 shadow-lg resize-vertical"
                      placeholder="Tell us about yourself..."
                    />
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-5 px-8 rounded-3xl font-bold text-xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300"
                    >
                      Save Changes
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditing(false);
                        setFormData({
                          name: profile.name || "",
                          email: profile.email || "",
                          bio: profile.bio || "",
                          avatar: profile.avatar || "",
                        });
                      }}
                      className="px-12 py-5 bg-slate-200 text-slate-700 rounded-3xl font-bold text-xl hover:bg-slate-300 hover:shadow-xl transition-all duration-300"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
