import React from "react";
import { Link, useLocation } from "react-router-dom";

interface NavButtonProps {
  to: string;
  label: string;
}

export const NavButton: React.FC<NavButtonProps> = ({ to, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`px-4 py-2 rounded-lg transition ${
        isActive
          ? "bg-white text-blue-600 font-semibold"
          : "bg-blue-500 hover:bg-blue-700"
      }`}
    >
      {label}
    </Link>
  );
};
