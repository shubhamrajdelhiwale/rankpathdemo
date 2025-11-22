import { useState } from "react";
import { supabase } from "../supabaseClient";
import { Mail, Loader2 } from "lucide-react";

export default function ResetPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const sendResetEmail = async () => {
    if (!email) return alert("Please enter your email");

    setLoading(true);

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/update-password`,
    });

    setLoading(false);

    if (error) {
      alert(error.message);
    } else {
      alert("Password reset email sent! Check your inbox.");
    }
  };

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-indigo-900 to-black px-4">
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-2xl shadow-xl w-full max-w-md text-white">

        <h2 className="text-3xl font-bold text-center mb-6">
          Reset Password 🔐
        </h2>

        <p className="text-gray-300 text-center mb-6 text-sm">
          Enter your registered email to receive a reset link.
        </p>

        <div className="relative mb-4">
          <Mail className="absolute left-3 top-3 text-gray-300" size={18} />
          <input
            type="email"
            className="w-full bg-black/30 border border-white/20 rounded-lg p-3 pl-10 text-white"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <button
          onClick={sendResetEmail}
          className="w-full bg-blue-600 hover:bg-blue-700 transition py-3 rounded-lg font-semibold flex justify-center"
        >
          {loading ? <Loader2 className="animate-spin" /> : "Send Reset Link"}
        </button>

      </div>
    </div>
  );
}
