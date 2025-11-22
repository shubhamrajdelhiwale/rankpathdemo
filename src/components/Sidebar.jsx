// src/components/Sidebar.jsx
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Home,
  FileText,
  BookOpen,
  ClipboardList,
  LogOut,
  File,
  Layers,
  Book,
  MonitorPlay,
  User,
  Lock,
  ShoppingBag,
  BarChart2,
  Bookmark,
  Flag,
  Calculator,
  ListChecks,
  Keyboard,
} from "lucide-react";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      section: "Main",
      links: [{ name: "Home", icon: <Home size={18} />, route: "/" }],
    },
    {
      section: "Tests",
      links: [
        { name: "Mock Test", icon: <ClipboardList size={18} />, route: "/mock-test" },
        { name: "Free Mock Test", icon: <File size={18} />, route: "/free-mock-test" },
        { name: "Free Test", icon: <ListChecks size={18} />, route: "/free-test" },
        { name: "Daily Quiz", icon: <BookOpen size={18} />, route: "/daily-quiz" },
        { name: "Typing Test", icon: <Keyboard size={18} />, route: "/typing-test" },
      ],
    },
    {
      section: "Daily Study",
      links: [
        { name: "Previous Year Paper", icon: <FileText size={18} />, route: "/previous-year-paper" },
        { name: "Current Affairs", icon: <Book size={18} />, route: "/current-affairs" },
        { name: "CA Monthly Magazines", icon: <Layers size={18} />, route: "/ca-monthly-magazines" },
        { name: "E-Books", icon: <BookOpen size={18} />, route: "/e-books" },
        { name: "Practice Batch", icon: <ClipboardList size={18} />, route: "/practice-batch" },
      ],
    },
    {
      section: "SelectionWay",
      links: [
        { name: "Plans", icon: <BarChart2 size={18} />, route: "/plans" },
        { name: "Free Videos", icon: <MonitorPlay size={18} />, route: "/free-videos" },
        { name: "Books Store", icon: <ShoppingBag size={18} />, route: "/books-store" },
      ],
    },
    {
      section: "Account",
      links: [
        { name: "My Profile", icon: <User size={18} />, route: "/my-profile" },
        { name: "Change Password", icon: <Lock size={18} />, route: "/change-password" },
        { name: "My Orders", icon: <ShoppingBag size={18} />, route: "/my-orders" },
        { name: "Attempt Analysis", icon: <BarChart2 size={18} />, route: "/attempt-analysis" },
        { name: "Saved Question", icon: <Bookmark size={18} />, route: "/saved-question" },
        { name: "Reported Question", icon: <Flag size={18} />, route: "/reported-question" },
        { name: "Exam Rank Calculator", icon: <Calculator size={18} />, route: "/exam-rank-calculator" },
      ],
    },
  ];

  const isActive = (route) => {
    if (route === "/") return location.pathname === "/";
    return location.pathname === route || location.pathname.startsWith(route + "/");
  };

  return (
    <>
      {/* Mobile Toggle */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-blue-600 text-white rounded-md"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle sidebar"
      >
        ☰
      </button>

      {/* Sidebar */}
      <div
        className={`fixed lg:static top-0 left-0 h-full w-64 bg-gray-900 text-white transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 transition-transform duration-300 z-40`}
      >
        {/* Header (always visible at top) */}
        <div className="p-4 text-2xl font-bold text-blue-400 border-b border-gray-700">
          RankPath
        </div>

        {/* Scrollable content below navbar height */}
        <div className="h-[calc(100vh-64px)] overflow-y-auto custom-scrollbar">
          <nav className="p-4 space-y-4 pb-6">
            {menuItems.map((section) => (
              <div key={section.section}>
                <h2 className="text-sm text-gray-400 uppercase mb-2 font-semibold">
                  {section.section}
                </h2>
                {section.links.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => {
                      navigate(link.route);
                      setIsOpen(false);
                    }}
                    className={`flex items-center w-full text-left gap-3 p-2 rounded-lg transition ${
                      isActive(link.route)
                        ? "bg-blue-600 text-white"
                        : "text-gray-300 hover:bg-gray-700"
                    }`}
                  >
                    {link.icon}
                    <span className="text-sm">{link.name}</span>
                  </button>
                ))}
              </div>
            ))}

            <div className="pt-4 mt-4 border-t border-gray-700">
              <button
                onClick={() => {
                  // handle logout or navigate to logout route
                  navigate("/"); // or navigate to a logout handler
                }}
                className="flex items-center gap-2 text-gray-300 hover:text-white w-full p-2 rounded"
              >
                <LogOut size={18} /> Logout
              </button>
            </div>

            <div className="mt-6 px-2">
              <button
                onClick={() => {
                  navigate("/UPSCTests");
                  setIsOpen(false);
                }}
                className="w-full text-left px-3 py-2 rounded bg-[#0b3a66] hover:bg-[#0e4c88] transition"
              >
                UPSC CSE
              </button>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
