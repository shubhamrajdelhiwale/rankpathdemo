import React from "react";
import { Home, BookOpen, Trophy, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function Layout({ children }) {
  const location = useLocation();
  const navItems = [
    { name: "Home", path: "/", icon: Home },
    { name: "Mock Tests", path: "/mocktests", icon: BookOpen },
    { name: "Leaderboard", path: "/leaderboard", icon: Trophy },
    { name: "Profile", path: "/profile", icon: User },
  ];

  return (
    <div className="flex h-screen w-screen bg-[#0b132b] text-gray-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-gradient-to-b from-[#0F172A] via-[#1E3A8A] to-[#2563EB] border-r border-[#1E3A8A] shadow-lg">
        <div className="p-5 text-2xl font-bold text-yellow-400 border-b border-[#1E3A8A]">
          RankPath
        </div>

        <nav className="flex-1 flex flex-col space-y-1 mt-2">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-6 py-3 rounded-lg transition font-medium ${
                location.pathname === item.path
                  ? "bg-white/20 text-yellow-300"
                  : "text-white/80 hover:bg-white/10"
              }`}
            >
              <item.icon size={20} />
              {item.name}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Right Section */}
      <div className="flex flex-col flex-1 h-full bg-[#0b132b]">
        {/* Navbar */}
        <header className="h-16 w-full bg-gradient-to-r from-[#0F172A] via-[#1E3A8A] to-[#2563EB] flex items-center justify-between px-6 sticky top-0 z-40 shadow-md">
          <h1 className="text-xl font-semibold text-yellow-400">Dashboard</h1>
          <button className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 px-4 py-2 rounded-lg text-sm font-semibold transition">
            Settings
          </button>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-[#0b132b] p-1">{children}</main>

        {/* Footer */}
        <footer className="bg-[#0b132b] border-t border-[#1E3A8A] text-center text-sm py-3 text-gray-400">
          © {new Date().getFullYear()} RankPath | All Rights Reserved
        </footer>
      </div>
    </div>
  );
}
