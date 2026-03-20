import React from "react";
import { useProducts } from "../customHooks/useProductApisHook";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const { data, isPending } = useProducts();

  if (isPending) return <h1>Loading...</h1>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-white mb-6">Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {data?.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Home;