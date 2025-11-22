import React, { useState } from "react";
import { supabase } from "../supabaseClient";
import { Mail, Lock, Smartphone, Facebook, Loader2, UserPlus } from "lucide-react";

export default function SignupPage() {
  const [step, setStep] = useState("signup");
  const [loading, setLoading] = useState(false);
  const [emailForm, setEmailForm] = useState({ email: "", password: "" });
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  const handleEmailChange = (e) =>
    setEmailForm({ ...emailForm, [e.target.name]: e.target.value });

  // EMAIL SIGNUP
  const emailSignup = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.auth.signUp({
      email: emailForm.email,
      password: emailForm.password,
    });

    setLoading(false);
    if (error) return alert(error.message);
    alert("Signup successful. Check your email for verification!");
    window.location.href = "/login";
  };

  // GOOGLE SIGNUP
  const googleSignup = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin },
    });
  };

  // FACEBOOK SIGNUP
  const facebookSignup = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "facebook",
      options: { redirectTo: window.location.origin },
    });
  };

  // OTP SEND
  const sendOtp = async () => {
    if (!phone) return alert("Enter phone number");

    setLoading(true);
    const { error } = await supabase.auth.signInWithOtp({ phone });
    setLoading(false);

    if (error) return alert(error.message);
    setStep("otp");
  };

  // OTP VERIFY
  const verifyOtp = async () => {
    setLoading(true);

    const { error } = await supabase.auth.verifyOtp({
      phone,
      token: otp,
      type: "sms",
    });

    setLoading(false);
    if (error) return alert(error.message);

    alert("Signup successful!");
    window.location.href = "/";
  };

  return (
    <div
      className="w-full min-h-[calc(97vh-100px)] px-4 md:px-10 
                 flex flex-col md:flex-row items-start md:items-center 
                 justify-center md:justify-between gap-10 md:gap-16 pt-2 pb-1 relative">

      {/* BACKGROUND BLUR EFFECT */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.20] pointer-events-none
                      bg-gradient-to-br from-purple-600 via-indigo-800 to-blue-900 blur-3xl"></div>

      {/* LEFT SIDE MOTIVATION SECTION */}
      <div className="flex-1 z-10 hidden md:block mt-6">
        <h1 className="text-5xl font-extrabold text-white leading-tight drop-shadow-xl">
          Start Your <span className="text-pink-400">Learning Journey</span><br />
          With Confidence & Passion
        </h1>

        <p className="text-gray-300 text-xl mt-5 max-w-2xl leading-8">
          More than <span className="text-yellow-300 font-bold">500,000 learners</span> 
          trust RankPath to begin their exam preparation the right way.
        </p>

        <div className="mt-10 space-y-4 text-lg text-gray-200 font-medium">
          <div className="flex items-center gap-3">✨ Build strong basics with structured learning</div>
          <div className="flex items-center gap-3">📘 Access high-quality smart notes</div>
          <div className="flex items-center gap-3">🧠 Improve faster with AI-powered insights</div>
          <div className="flex items-center gap-3">🎯 Track your improvement every week</div>
        </div>
      </div>

      {/* SIGNUP CARD */}
      <div
        className="w-full max-w-md mx-auto md:mx-0 z-20
                   bg-white/10 backdrop-blur-xl border border-white/20
                   shadow-xl rounded-2xl p-6 flex flex-col gap-4">

        <h2 className="text-3xl font-bold text-white text-center flex items-center justify-center gap-2">
          <UserPlus size={26} /> Create Account
        </h2>

        {/* SOCIAL SIGNUP BUTTONS */}
        <div className="grid grid-cols-3 gap-3">
          <button onClick={googleSignup} className="bg-white text-black py-2 rounded-lg shadow">
            <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-6 mx-auto" />
          </button>

          <button onClick={facebookSignup} className="bg-blue-600 text-white py-2 rounded-lg shadow">
            <Facebook size={20} className="mx-auto" />
          </button>

          <button onClick={() => setStep("phone")} className="bg-green-600 text-white py-2 rounded-lg shadow">
            <Smartphone size={20} className="mx-auto" />
          </button>
        </div>

        {/* DIVIDER */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-white/20" />
          <span className="text-white/60 text-xs">OR SIGN UP WITH EMAIL</span>
          <div className="flex-1 h-px bg-white/20" />
        </div>

        {/* PHONE SIGNUP */}
        {step === "phone" && (
          <div className="space-y-3">
            <input
              type="tel"
              placeholder="Phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-black/20 text-white border border-white/20 rounded-lg p-3"
            />

            <button onClick={sendOtp} className="w-full bg-green-600 py-2 rounded-lg text-white">
              {loading ? <Loader2 className="animate-spin" /> : "Send OTP"}
            </button>
          </div>
        )}

        {/* OTP VERIFY */}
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

        {/* EMAIL SIGNUP */}
        {step === "signup" && (
          <form onSubmit={emailSignup} className="space-y-3">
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

            <button type="submit" className="w-full bg-purple-600 py-2 rounded-lg text-white">
              {loading ? <Loader2 className="animate-spin" /> : "Create Account"}
            </button>
          </form>
        )}

        <div className="text-sm text-gray-300 flex justify-between mt-1">
          <a href="/login" className="hover:text-yellow-300">
            Already have an account?
          </a>
        </div>
      </div>
    </div>
  );
}
