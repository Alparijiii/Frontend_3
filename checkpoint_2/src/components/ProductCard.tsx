import React from "react";
import type { Product } from "../data/dummyProducts";
import { Link } from "react-router-dom";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-white border rounded-xl overflow-hidden shadow-md hover:shadow-lg transition">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-40 object-cover"
      />
      <div className="p-3">
        <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-2">
          Rp {product.price.toLocaleString("id-ID")}
        </p>
        <Link
          to={`/products/${product.id}`}
          className="text-blue-600 hover:underline text-sm"
        >
          Lihat Detail
        </Link>
      </div>
    </div>
  );
};
