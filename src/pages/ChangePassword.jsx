import { useState } from "react";
import { Eye, EyeOff, Lock, Phone, ArrowLeft, CheckCircle } from "lucide-react";

export default function ChangePassword({ setCurrentPage }) {
  const [tab, setTab] = useState("change"); // "change" | "forgot"
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  // For forgot password
  const [phone, setPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [newPassForgot, setNewPassForgot] = useState("");
  const [confirmPassForgot, setConfirmPassForgot] = useState("");

  // ✅ Change password logic
  const handlePasswordChange = (e) => {
    e.preventDefault();

    if (!oldPassword || !newPassword || !confirmPassword) {
      setMessageType("error");
      setMessage("⚠️ Please fill all fields.");
      return;
    }

    if (newPassword.length < 6) {
      setMessageType("error");
      setMessage("🔒 Password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessageType("error");
      setMessage("❌ Passwords do not match.");
      return;
    }

    if (oldPassword === newPassword) {
      setMessageType("error");
      setMessage("⚠️ New password cannot be same as old one.");
      return;
    }

    setMessageType("success");
    setMessage("✅ Password changed successfully!");

    // ✅ redirect to Home after delay
    setTimeout(() => {
      console.log("Redirecting to Home...");
      setCurrentPage("Home");
    }, 1500);
  };

  // ✅ Send OTP for forgot password
  const handleSendOtp = () => {
    if (phone.length !== 10) {
      setMessageType("error");
      setMessage("📱 Enter valid 10-digit phone number.");
      return;
    }
    const otpGen = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(otpGen);
    setOtpSent(true);
    setMessageType("success");
    setMessage(`📨 OTP sent to +91-${phone}. (Demo OTP: ${otpGen})`);
  };

  // ✅ Verify OTP and reset password
  const handleVerifyOtp = (e) => {
    e.preventDefault();

    if (otp !== generatedOtp) {
      setMessageType("error");
      setMessage("❌ Invalid OTP. Try again.");
      return;
    }

    if (!newPassForgot || !confirmPassForgot) {
      setMessageType("error");
      setMessage("⚠️ Please enter new password fields.");
      return;
    }

    if (newPassForgot !== confirmPassForgot) {
      setMessageType("error");
      setMessage("❌ Passwords do not match.");
      return;
    }

    setMessageType("success");
    setMessage("✅ Password reset successful!");

    setTimeout(() => {
      console.log("Redirecting to Home...");
      setCurrentPage("Home");
    }, 1500);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#0d1321] text-white">
      <div className="bg-[#1a2238] p-8 rounded-2xl shadow-lg w-full max-w-md">
        {/* Header */}
        <div className="flex justify-center mb-6">
          <Lock className="text-blue-400 mr-2" size={28} />
          <h2 className="text-2xl font-bold">
            {tab === "change" ? "Change Password" : "Forgot Password"}
          </h2>
        </div>

        {/* Message */}
        {message && (
          <div
            className={`mb-4 text-center text-sm ${
              messageType === "success" ? "text-green-400" : "text-red-400"
            }`}
          >
            {message}
          </div>
        )}

        {/* === Change Password === */}
        {tab === "change" && (
          <form onSubmit={handlePasswordChange} className="space-y-4">
            {/* Old Password */}
            <div className="relative">
              <label className="block text-gray-300 mb-1">Old Password</label>
              <input
                type={showOld ? "text" : "password"}
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                className="w-full px-4 py-2 bg-[#0d1321] text-white border border-gray-600 rounded-lg focus:outline-none focus:border-blue-400"
              />
              <button
                type="button"
                className="absolute right-3 top-8 text-gray-400"
                onClick={() => setShowOld(!showOld)}
              >
                {showOld ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* New Password */}
            <div className="relative">
              <label className="block text-gray-300 mb-1">New Password</label>
              <input
                type={showNew ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-4 py-2 bg-[#0d1321] text-white border border-gray-600 rounded-lg focus:outline-none focus:border-blue-400"
              />
              <button
                type="button"
                className="absolute right-3 top-8 text-gray-400"
                onClick={() => setShowNew(!showNew)}
              >
                {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <label className="block text-gray-300 mb-1">
                Confirm Password
              </label>
              <input
                type={showConfirm ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-2 bg-[#0d1321] text-white border border-gray-600 rounded-lg focus:outline-none focus:border-blue-400"
              />
              <button
                type="button"
                className="absolute right-3 top-8 text-gray-400"
                onClick={() => setShowConfirm(!showConfirm)}
              >
                {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-2 bg-blue-500 hover:bg-blue-600 rounded-lg text-white font-semibold transition-all"
            >
              Update Password
            </button>
          </form>
        )}

        {/* === Forgot Password === */}
        {tab === "forgot" && (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            {!otpSent ? (
              <>
                <label className="block text-gray-300 mb-1">
                  Registered Phone Number
                </label>
                <div className="flex gap-2">
                  <span className="bg-[#0d1321] px-3 py-2 rounded-lg border border-gray-600 text-gray-400">
                    +91
                  </span>
                  <input
                    type="number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter phone number"
                    className="flex-1 px-3 py-2 bg-[#0d1321] text-white border border-gray-600 rounded-lg focus:outline-none focus:border-blue-400"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleSendOtp}
                  className="w-full py-2 bg-blue-500 hover:bg-blue-600 rounded-lg text-white font-semibold transition-all"
                >
                  Send OTP
                </button>
              </>
            ) : (
              <>
                <label className="block text-gray-300 mb-1">Enter OTP</label>
                <input
                  type="number"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter received OTP"
                  className="w-full px-3 py-2 bg-[#0d1321] text-white border border-gray-600 rounded-lg focus:outline-none focus:border-blue-400"
                />

                <label className="block text-gray-300 mb-1">New Password</label>
                <input
                  type="password"
                  value={newPassForgot}
                  onChange={(e) => setNewPassForgot(e.target.value)}
                  className="w-full px-3 py-2 bg-[#0d1321] text-white border border-gray-600 rounded-lg focus:outline-none focus:border-blue-400"
                />

                <label className="block text-gray-300 mb-1">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  value={confirmPassForgot}
                  onChange={(e) => setConfirmPassForgot(e.target.value)}
                  className="w-full px-3 py-2 bg-[#0d1321] text-white border border-gray-600 rounded-lg focus:outline-none focus:border-blue-400"
                />

                <button
                  type="submit"
                  className="w-full py-2 bg-green-500 hover:bg-green-600 rounded-lg text-white font-semibold transition-all flex items-center justify-center gap-2"
                >
                  <CheckCircle size={16} /> Reset Password
                </button>
              </>
            )}
          </form>
        )}

        {/* Switch between tabs */}
        <div className="mt-6 text-center text-sm text-gray-400">
          {tab === "change" ? (
            <button
              onClick={() => setTab("forgot")}
              className="text-blue-400 hover:underline"
            >
              Forgot Password?
            </button>
          ) : (
            <button
              onClick={() => setTab("change")}
              className="flex items-center justify-center text-blue-400 hover:underline mx-auto gap-1"
            >
              <ArrowLeft size={14} /> Back to Change Password
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
