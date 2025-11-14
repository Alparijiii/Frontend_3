import React from "react";
import { NavButton } from "../components/NavButton";

export const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center space-y-4">
      <h1 className="text-3xl font-bold">Welcome to Bakul Kopling</h1>
      <p className="text-gray-600">Klik tombol di bawah ini untuk melihat produk kami</p>
      <NavButton to="/products" label="Lihat Produk" />
    </div>
  );
};
