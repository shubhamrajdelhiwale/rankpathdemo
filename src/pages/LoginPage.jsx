import React, { useState } from "react";
import { supabase } from "../supabaseClient";
import { Mail, Lock, Smartphone, Facebook, Loader2 } from "lucide-react";

export default function LoginPage() {
  const [step, setStep] = useState("login");
  const [loading, setLoading] = useState(false);
  const [emailForm, setEmailForm] = useState({ email: "", password: "" });
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  const handleEmailChange = (e) =>
    setEmailForm({ ...emailForm, [e.target.name]: e.target.value });

  const emailLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email: emailForm.email,
      password: emailForm.password,
    });

    setLoading(false);
    if (error) return alert(error.message);
    window.location.href = "/";
  };

  const googleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin },
    });
  };

  const facebookLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "facebook",
      options: { redirectTo: window.location.origin },
    });
  };

  const sendOtp = async () => {
    if (!phone) return alert("Enter phone number");

    setLoading(true);
    const { error } = await supabase.auth.signInWithOtp({ phone });
    setLoading(false);

    if (error) return alert(error.message);
    setStep("otp");
  };

  const verifyOtp = async () => {
    setLoading(true);

    const { error } = await supabase.auth.verifyOtp({
      phone,
      token: otp,
      type: "sms",
    });

    setLoading(false);
    if (error) return alert(error.message);
    window.location.href = "/";
  };

  return (
    <div className="w-full min-h-[calc(97vh-100px)] px-4 md:px-10 
                    flex flex-col md:flex-row items-start md:items-center 
                    justify-center md:justify-between gap-10 md:gap-20 pt-6 pb-4 relative">

      <div className="absolute top-0 left-0 w-full h-full opacity-[0.18] pointer-events-none
                      bg-gradient-to-br from-cyan-600 via-blue-800 to-indigo-900 blur-3xl"></div>

      <div className="flex-1 z-10 hidden md:block mt-4">
        <h1 className="text-5xl font-extrabold text-white leading-tight drop-shadow-xl">
          Level Up Your <span className="text-yellow-400">Preparation</span><br />
          and Achieve Your Dream Rank
        </h1>

        <p className="text-gray-300 text-xl mt-5 max-w-2xl leading-8">
          Trusted by <span className="text-blue-400 font-bold">350,000+ students</span>
          preparing smarter with RankPath.
        </p>

        <div className="mt-10 space-y-4 text-lg text-gray-200 font-medium">
          <div className="flex items-center gap-3">🚀 Boost accuracy with analytics</div>
          <div className="flex items-center gap-3">📈 Real-time rankings</div>
          <div className="flex items-center gap-3">🔥 Daily quizzes for weak topics</div>
          <div className="flex items-center gap-3">🏆 Compete with thousands</div>
        </div>
      </div>

      <div className="w-full max-w-md mx-auto md:mx-0 z-20
                      bg-white/10 backdrop-blur-xl border border-white/20
                      shadow-xl rounded-2xl p-6 flex flex-col gap-4">

        <h2 className="text-3xl font-bold text-white text-center">
          Welcome Back 👋
        </h2>

        <div className="grid grid-cols-3 gap-3">
          <button onClick={googleLogin} className="bg-white text-black py-2 rounded-lg shadow">
            <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-6 mx-auto" />
          </button>

          <button onClick={facebookLogin} className="bg-blue-600 text-white py-2 rounded-lg shadow">
            <Facebook size={20} className="mx-auto" />
          </button>

          <button onClick={() => setStep("phone")} className="bg-emerald-600 text-white py-2 rounded-lg shadow">
            <Smartphone size={20} className="mx-auto" />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-white/20" />
          <span className="text-white/60 text-xs">OR EMAIL LOGIN</span>
          <div className="flex-1 h-px bg-white/20" />
        </div>

        {step === "phone" && (
          <div className="space-y-3">
            <input
              type="tel"
              placeholder="Phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-black/20 text-white border border-white/20 rounded-lg p-3"
            />

            <button onClick={sendOtp} className="w-full bg-emerald-600 py-2 rounded-lg text-white">
              {loading ? <Loader2 className="animate-spin" /> : "Send OTP"}
            </button>
          </div>
        )}

        {step === "otp" && (
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full bg-black/20 text-white border border-white/20 rounded-lg p-3"
            />

            <button onClick={verifyOtp} className="w-full bg-yellow-500 py-2 rounded-lg text-black">
              {loading ? <Loader2 className="animate-spin" /> : "Verify OTP"}
            </button>
          </div>
        )}

        {step === "login" && (
          <form onSubmit={emailLogin} className="space-y-3">
            <div className="relative">
              <Mail size={18} className="absolute left-3 top-3 text-gray-300" />
              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={emailForm.email}
                onChange={handleEmailChange}
                className="w-full bg-black/20 text-white border border-white/20 rounded-lg p-3 pl-10"
              />
            </div>

            <div className="relative">
              <Lock size={18} className="absolute left-3 top-3 text-gray-300" />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={emailForm.password}
                onChange={handleEmailChange}
                className="w-full bg-black/20 text-white border border-white/20 rounded-lg p-3 pl-10"
              />
            </div>

            <button type="submit" className="w-full bg-blue-600 py-2 rounded-lg text-white">
              {loading ? <Loader2 className="animate-spin" /> : "Login"}
            </button>
          </form>
        )}

        <div className="text-sm text-gray-300 flex justify-between mt-1">
          <a href="/reset-password" className="hover:text-white cursor-pointer">
  Forgot Password?
</a>

          <a href="/signup" className="hover:text-yellow-300">Create Account</a>
        </div>
      </div>
    </div>
  );
}
