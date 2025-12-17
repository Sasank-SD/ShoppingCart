import { useState } from "react";
import products from "../products";
import ProductCard from "../ProductsCard";

export default function Home() {
  // state for price filter
  const [priceFilter, setPriceFilter] = useState("all");

  // filter logic
  const filteredProducts = products.filter((product) => {
    if (priceFilter === "all") return true;
    return product.price <= Number(priceFilter);
  });

  return (
    <div>
      <h2>Products</h2>

      <div style={{ marginBottom: "20px" }}>
        <label style={{ marginRight: "10px", fontWeight: "600" }}>
          Filter by Price:
        </label>

        <select
          value={priceFilter}
          onChange={(e) => setPriceFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="1000">Below ₹1000</option>
          <option value="2000">Below ₹2000</option>
          <option value="3000">Below ₹3000</option>
        </select>
      </div>

      {/* Products Grid */}
      <div className="grid">
        {filteredProducts.length === 0 ? (
          <p>No products found</p>
        ) : (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        )}
      </div>
    </div>
  );
}

