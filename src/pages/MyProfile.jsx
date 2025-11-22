import React, { useState, useEffect, useRef } from "react";
import { supabase } from "../supabaseClient";
import { Camera, Edit3, Crown, LogOut, Star, Clock, Target } from "lucide-react";

export default function MyProfile() {
  const [userData, setUserData] = useState(null);
  const [editing, setEditing] = useState(false);
  const fileInputRef = useRef(null);

  // ============================
  // FETCH USER DETAILS
  // ============================
  useEffect(() => {
    async function fetchUser() {
      const { data } = await supabase.auth.getUser();
      if (!data.user) return;

      const profile = {
        name: data.user.user_metadata.full_name || "",
        email: data.user.email,
        avatar:
          data.user.user_metadata.avatar_url ||
          "/images/profile.default.logo.jpg",
        joinDate: new Date(data.user.created_at).toLocaleDateString("en-US", {
          month: "short",
          year: "numeric",
        }),
        plan: "Free Member",
      };

      setUserData(profile);
    }

    fetchUser();
  }, []);

  // ============================
  // IMAGE UPLOAD + UPDATE
  // ============================
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // local preview
    const preview = URL.createObjectURL(file);
    setUserData({ ...userData, avatar: preview });

    const fileExt = file.name.split(".").pop();
    const fileName = `${Date.now()}.${fileExt}`;
    const filePath = `avatars/${fileName}`;

    // upload to bucket
    const { error: uploadError } = await supabase.storage
      .from("avatars")
      .upload(filePath, file);

    if (uploadError) {
      console.log(uploadError);
      alert("Image upload failed!");
      return;
    }

    // get public URL for saved image
    const { data } = supabase.storage.from("avatars").getPublicUrl(filePath);

    const publicUrl = data.publicUrl;

    // update supabase user metadata
    await supabase.auth.updateUser({
      data: { avatar_url: publicUrl },
    });

    setUserData({ ...userData, avatar: publicUrl });

    alert("Profile picture updated!");
  };

  // ============================
  // SAVE PROFILE CHANGES
  // ============================
  const saveProfile = async () => {
    setEditing(false);

    const { error } = await supabase.auth.updateUser({
      email: userData.email,
      data: {
        full_name: userData.name,
        avatar_url: userData.avatar,
      },
    });

    if (error) alert(error.message);
    else alert("Profile updated!");
  };

  if (!userData)
    return <div className="text-white p-10">Loading profile...</div>;

  return (
    <main className="flex-1 overflow-y-auto bg-[#0d1321] min-h-screen text-white flex flex-col items-center">

      {/* ================= PROFILE HEADER ================= */}
      <div className="w-full max-w-6xl bg-[#111831] border border-gray-700 rounded-3xl shadow-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-8 mt-8 relative overflow-hidden">

        <div className="absolute inset-0 bg-gradient-to-r from-[#3b82f6]/10 via-[#8b5cf6]/10 to-[#ec4899]/10 blur-3xl"></div>

        {/* AVATAR */}
        <div className="relative z-10 group">
          <img
            src={userData.avatar}
            className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-[#0d1321] object-cover shadow-lg"
            alt="Profile"
          />

          <button
            onClick={() => fileInputRef.current.click()}
            className="absolute bottom-2 right-2 bg-blue-600 p-2 rounded-full hover:bg-blue-700 transition"
          >
            <Camera size={16} />
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />
        </div>

        {/* MAIN INFO */}
        <div className="text-center md:text-left flex-1 z-10">
          <div className="flex flex-col md:flex-row items-center gap-3">
            <h1 className="text-3xl font-bold">{userData.name || "Your Name"}</h1>

            <span className="inline-flex items-center gap-1 bg-yellow-500 text-black text-sm px-3 py-1 rounded-full font-medium">
              <Crown size={15} /> {userData.plan}
            </span>
          </div>

          <p className="text-gray-300">{userData.email}</p>
          <p className="text-gray-400 text-sm">Member since {userData.joinDate}</p>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-3 gap-4 text-center z-10">
          <div className="bg-[#1b2541] px-4 py-2 rounded-lg shadow">
            <Star className="mx-auto text-yellow-400 mb-1" size={18} />
            <p className="text-lg font-bold text-yellow-400">4.8</p>
            <p className="text-gray-400 text-xs">Rating</p>
          </div>

          <div className="bg-[#1b2541] px-4 py-2 rounded-lg shadow">
            <Clock className="mx-auto text-blue-400 mb-1" size={18} />
            <p className="text-lg font-bold text-blue-400">12hr</p>
            <p className="text-gray-400 text-xs">Study</p>
          </div>

          <div className="bg-[#1b2541] px-4 py-2 rounded-lg shadow">
            <Target className="mx-auto text-green-400 mb-1" size={18} />
            <p className="text-lg font-bold text-green-400">92%</p>
            <p className="text-gray-400 text-xs">Accuracy</p>
          </div>
        </div>
      </div>

      {/* ================= DETAILS SECTIONS ================= */}
      <div className="mt-10 max-w-6xl w-full grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* PERSONAL INFO */}
        <div className="bg-[#111831] border border-gray-700 rounded-2xl p-6 shadow-lg">
          <div className="flex justify-between mb-4">
            <h2 className="text-lg font-semibold">Personal Information</h2>

            <button
              onClick={() => (editing ? saveProfile() : setEditing(true))}
              className="text-blue-400 hover:text-blue-300 flex items-center gap-1"
            >
              <Edit3 size={16} /> {editing ? "Save" : "Edit"}
            </button>
          </div>

          <div className="space-y-4">

            {/* NAME */}
            <div>
              <label className="text-gray-400 text-sm">Full Name</label>
              {editing ? (
                <input
                  type="text"
                  value={userData.name}
                  onChange={(e) =>
                    setUserData({ ...userData, name: e.target.value })
                  }
                  className="w-full bg-[#0d1321] border border-gray-600 rounded-md p-2 mt-1"
                />
              ) : (
                <p className="text-lg">{userData.name || "Your Name"}</p>
              )}
            </div>

            {/* EMAIL */}
            <div>
              <label className="text-gray-400 text-sm">Email</label>
              {editing ? (
                <input
                  type="email"
                  value={userData.email}
                  onChange={(e) =>
                    setUserData({ ...userData, email: e.target.value })
                  }
                  className="w-full bg-[#0d1321] border border-gray-600 rounded-md p-2 mt-1"
                />
              ) : (
                <p className="text-lg">{userData.email}</p>
              )}
            </div>

            {/* PLAN */}
            <div>
              <label className="text-gray-400 text-sm">Plan</label>
              <p className="text-lg">{userData.plan}</p>
            </div>

            {/* JOIN DATE */}
            <div>
              <label className="text-gray-400 text-sm">Member Since</label>
              <p className="text-lg">{userData.joinDate}</p>
            </div>
          </div>
        </div>

        {/* PERFORMANCE */}
        <div className="bg-[#111831] border border-gray-700 rounded-2xl p-6 shadow-lg">
          <h2 className="text-lg font-semibold mb-4">Performance</h2>

          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="bg-[#1b2541] p-4 rounded-lg">
              <p className="text-3xl font-bold text-blue-400">92%</p>
              <p className="text-gray-400 text-sm">Accuracy</p>
            </div>
            <div className="bg-[#1b2541] p-4 rounded-lg">
              <p className="text-3xl font-bold text-green-400">47</p>
              <p className="text-gray-400 text-sm">Tests Taken</p>
            </div>
            <div className="bg-[#1b2541] p-4 rounded-lg">
              <p className="text-3xl font-bold text-yellow-400">1289</p>
              <p className="text-gray-400 text-sm">Rank</p>
            </div>
            <div className="bg-[#1b2541] p-4 rounded-lg">
              <p className="text-3xl font-bold text-pink-400">12hr</p>
              <p className="text-gray-400 text-sm">Study Time</p>
            </div>
          </div>
        </div>

        {/* ACCOUNT SETTINGS */}
        <div className="bg-[#111831] border border-gray-700 rounded-2xl p-6 shadow-lg">
          <h2 className="text-lg font-semibold mb-4">Account Settings</h2>

          <div className="space-y-3">
            <button className="w-full bg-blue-600 py-2 rounded-md hover:bg-blue-700 transition">
              Upgrade Plan
            </button>

            <button
              className="w-full bg-[#1e293b] py-2 rounded-md hover:bg-[#2c3a5b] transition flex items-center justify-center gap-2"
              onClick={async () => {
                await supabase.auth.signOut();
                window.location.href = "/login";
              }}
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>

      </div>
    </main>
  );
}
