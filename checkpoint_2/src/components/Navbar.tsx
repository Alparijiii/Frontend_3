import React from "react";
import { NavButton } from "./NavButton";

export const Navbar: React.FC = () => {
  return (
    <nav className="flex justify-between items-center px-6 py-3 bg-blue-600 text-white shadow-md">
      <h1 className="font-bold text-lg">Bakul Kopling</h1>
      <div className="flex gap-3">
        <NavButton to="/" label="Home" />
        <NavButton to="/products" label="Products" />
        <NavButton to="/cart" label="Cart" />
      </div>
    </nav>
  );
};
