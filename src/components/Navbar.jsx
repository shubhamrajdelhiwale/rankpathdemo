import { useState, useEffect, useRef } from "react";
import { Bell, ChevronDown, Menu } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "../supabaseClient";

export default function Navbar() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

  const dropdownRef = useRef(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data?.user || null);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_, session) => setUser(session?.user || null)
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  // 🔥 Close dropdown on clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    window.location.href = "/login";
  };

  return (
    <nav className="fixed top-0 left-0 w-full h-16 bg-gray-900 flex items-center justify-between px-6 shadow-lg z-50 border-b border-gray-800 
    md:left-[250px] md:w-[calc(100%-250px)] md:border-b-0">

      {/* Desktop Navbar */}
      <div className="hidden md:flex w-full items-center justify-between">

        {/* Left Links */}
        <div className="flex items-center gap-6 text-white font-semibold">
          <span className="cursor-pointer hover:text-yellow-400 transition">Exams</span>
          <span className="cursor-pointer hover:text-yellow-400 transition">Live Tests</span>
          <span className="cursor-pointer hover:text-yellow-400 transition">My Tests</span>
          <span className="cursor-pointer hover:text-yellow-400 transition">Books</span>
        </div>

        {/* Search Bar */}
        <div className="flex-1 flex justify-center">
          <input
            type="text"
            placeholder="Search exams, tests..."
            className="w-4/5 bg-white text-black border border-white placeholder-gray-900 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
          />
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-5 relative">

          {/* Notification */}
          <button className="relative text-white hover:text-yellow-400 transition">
            <Bell size={22} />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full px-[5px]">
              3
            </span>
          </button>

          {/* Pass Pro */}
          <button className="flex items-center gap-1 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold px-4 py-2 rounded-lg transition shadow-md">
            ⭐ Pass Pro
          </button>

          {/* ---------- AUTH BASED ---------- */}

          {!user && (
            <>
              <Link to="/login">
                <button className="bg-[#2563EB] hover:bg-[#1E40AF] text-white font-semibold px-4 py-2 rounded-lg shadow transition">
                  Login
                </button>
              </Link>

              <Link to="/signup">
                <button className="relative inline-flex items-center justify-center px-4 py-2 font-semibold text-white rounded-lg overflow-hidden transition-all duration-300 
                bg-transparent border border-transparent 
                hover:shadow-[0_0_18px_rgba(255,165,0,0.6)] hover:scale-[1.05]">
                  <span className="absolute inset-0 rounded-lg p-[1px] bg-gradient-to-r from-orange-300 via-orange-400 to-orange-500"></span>
                  <span className="relative z-10">Sign Up</span>
                </button>
              </Link>
            </>
          )}

          {/* Profile Dropdown (CLICK TO OPEN) */}
          {user && (
            <div className="relative" ref={dropdownRef}>
              <div
                className="flex items-center gap-1 cursor-pointer"
                onClick={() => setIsProfileOpen(!isProfileOpen)} // CLICK TO OPEN
              >
                <div className="w-8 h-8 rounded-full bg-[#20BFEA] flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="white"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25a8.25 8.25 0 0115 0v.75H4.5v-.75z"
                    />
                  </svg>
                </div>
                <ChevronDown size={16} color="#A0AEC0" />
              </div>

              {isProfileOpen && (
                <div className="absolute right-0 mt-3 w-44 bg-white rounded-xl shadow-xl py-2 z-50 border border-gray-100 animate-fadeIn">

                  <Link to="/my-profile">
                    <button className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">
                      My Profile
                    </button>
                  </Link>

                  <Link to="/settings">
                    <button className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">
                      Settings
                    </button>
                  </Link>

                  <button
                    onClick={logout}
                    className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-100 font-semibold"
                  >
                    Logout
                  </button>

                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* -------- Mobile Navbar -------- */}
      <div className="flex md:hidden w-full items-center justify-between">
        <div className="text-white text-xl font-bold">RankPath</div>

        <div className="flex items-center gap-4">
          <button className="text-white hover:text-yellow-400 transition">
            <Bell size={22} />
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white focus:outline-none"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
}
