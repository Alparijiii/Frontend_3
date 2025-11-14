import React from "react";
import { dummyProducts } from "../data/dummyProducts";
import { ProductCard } from "../components/ProductCard";

export const Products: React.FC = () => {
  return (
    <div className="p-5 grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
      {dummyProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
