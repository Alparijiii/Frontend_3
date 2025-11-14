import React from "react";
import { useParams, Link } from "react-router-dom";
import { dummyProducts } from "../data/dummyProducts";

export const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const product = dummyProducts.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="p-5 text-center">
        <h2 className="text-xl font-semibold mb-2">Produk tidak ditemukan</h2>
        <Link to="/products" className="text-blue-600 hover:underline">
          Kembali ke Produk
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-5">
      <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded-lg mb-4"
      />
      <p className="text-gray-700 mb-2">
        Rp {product.price.toLocaleString("id-ID")}
      </p>
      <p className="text-gray-600 mb-4">{product.description}</p>
      <Link to="/products" className="text-blue-600 hover:underline">
        ← Kembali
      </Link>
    </div>
  );
};
