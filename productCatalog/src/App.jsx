import React, { useState, useEffect } from "react";

export default function App() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      setError(false);
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        if (!res.ok) throw new Error("Network response was not ok");
        const data = await res.json();
        setProducts(data);
      } catch (e) {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  function handleSearchChange(e) {
    setSearchQuery(e.target.value);
  }

  return (
    <div style={{ maxWidth: 10000, margin: "20px auto", padding: 10 }}>
      <h1>Product Catalog</h1>

      <input
        type="text"
        placeholder="Search products..."
        value={searchQuery}
        onChange={handleSearchChange}
        style={{
          width: "100%",
          padding: "10px 15px",
          fontSize: 16,
          marginBottom: 20,
          boxSizing: "border-box",
        }}
      />

      {loading && <p>Loading products...</p>}

      {error && (
        <p style={{ color: "red" }}>
          Failed to load products. Please refresh the page.
        </p>
      )}

      {!loading && !error && filteredProducts.length === 0 && (
        <p>No products found.</p>
      )}

      {!loading && !error && filteredProducts.length > 0 && (
        <div
          className="product-list"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 20,
            justifyContent: "center",
          }}
        >
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="product-card"
              style={{
                border: "1px solid #ccc",
                borderRadius: 8,
                padding: 15,
                width: 200,
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                backgroundColor: "#fafafa",
              }}
            >
              <img
                src={product.image}
                alt={product.title}
                style={{
                  width: "100%",
                  height: 150,
                  objectFit: "contain",
                  marginBottom: 10,
                }}
              />
              <h3
                style={{
                  fontSize: 16,
                  height: 50,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
                title={product.title}
              >
                {product.title}
              </h3>
              <p
                style={{
                  fontWeight: "bold",
                  fontSize: 18,
                  marginTop: "auto",
                  color: "#333",
                }}
              >
                ${product.price.toFixed(2)}
              </p>
              <p
                style={{
                  fontSize: 12,
                  color: "#777",
                  marginTop: 5,
                  fontStyle: "italic",
                }}
              >
                {product.category}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
