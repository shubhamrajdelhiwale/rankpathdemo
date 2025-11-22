import { NavLink } from "react-router-dom";
import { Home, BookOpen, Trophy } from "lucide-react";

export default function BottomNav() {
  const navItems = [
    { name: "Home", path: "/", icon: Home },
    { name: "Mock Tests", path: "/mocktests", icon: BookOpen },
    { name: "Leaderboard", path: "/leaderboard", icon: Trophy },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-lg flex justify-around py-2 z-50">
      {navItems.map(({ name, path, icon: Icon }) => (
        <NavLink
          key={name}
          to={path}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center text-xs font-medium ${
              isActive
                ? "text-blue-600 dark:text-blue-400"
                : "text-gray-600 dark:text-gray-300"
            }`
          }
        >
          <Icon size={22} />
          <span>{name}</span>
        </NavLink>
      ))}
    </nav>
  );
}
