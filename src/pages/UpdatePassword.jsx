import { useState } from "react";
import { supabase } from "../supabaseClient";
import { Lock, Loader2 } from "lucide-react";

export default function UpdatePassword() {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const updatePassword = async () => {
    if (!password) return alert("Enter a new password");

    setLoading(true);

    const { error } = await supabase.auth.updateUser({ password });

    setLoading(false);

    if (error) {
      alert(error.message);
    } else {
      alert("Password updated successfully!");
      window.location.href = "/login";
    }
  };

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-blue-900 to-black px-4">
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-2xl shadow-xl w-full max-w-md text-white">

        <h2 className="text-3xl font-bold text-center mb-6">
          Create New Password 🔑
        </h2>

        <div className="relative mb-4">
          <Lock className="absolute left-3 top-3 text-gray-300" size={18} />
          <input
            type="password"
            className="w-full bg-black/30 border border-white/20 rounded-lg p-3 pl-10 text-white"
            placeholder="New password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          onClick={updatePassword}
          className="w-full bg-green-600 hover:bg-green-700 transition py-3 rounded-lg font-semibold flex justify-center"
        >
          {loading ? <Loader2 className="animate-spin" /> : "Update Password"}
        </button>

      </div>
    </div>
  );
}
