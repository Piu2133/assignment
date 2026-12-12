import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "./features/products/productsSlice";
import { addToCart, removeFromCart } from "./features/cart/cartSlice";
function App() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cartItems || []);
  const handleAddToCart = (product) => {
  dispatch(addToCart(product));
};
const handleRemoveFromCart = (id) => {
  dispatch(removeFromCart(id));
};
  const { products, loading, error } = useSelector(
    (state) => state.products
  );
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div style={{ fontFamily: "Arial", minHeight: "100vh" }}>
    <p>Cart Items: {cartItems.length}</p>
      {/* Navbar */}
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        backgroundColor: "#ffffff"
      }}>
        <h1 style={{ color: "#2563eb" }}>ShopEasy</h1>

        <nav>
          <a href="#home" style={{ margin: "10px" }}>Home</a>
          <a href="#products" style={{ margin: "10px" }}>Products</a>
        </nav>
      </header>

      {/* Home Section */}
      <section id="home" style={{
        backgroundColor: "#dbeafe",
        textAlign: "center",
        padding: "60px 20px"
      }}>
        <h2>Welcome to ShopEasy</h2>
        <p>Find your favorite products at great prices.</p>

        <a href="#products">
          <button style={{
            backgroundColor: "#2563eb",
            color: "white",
            padding: "12px 25px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}>
            Shop Now
          </button>
        </a>
      </section>
    {/* Cart Section */}
    <section style={{ padding: "30px", backgroundColor: "#f3f4f6" }}>
  <h2>My Cart ({cartItems.length})</h2>

  {cartItems.length === 0 ? (
    <p>Your cart is empty.</p>
  ) : (
    cartItems.map((item) => (
      <div key={item.id} style={{
        backgroundColor: "white",
        padding: "15px",
        marginBottom: "10px",
        borderRadius: "8px"
      }}>
        <img
          src={item.image}
          alt={item.title}
          style={{ width: "70px", height: "70px", objectFit: "contain" }}
        />

        <h3>{item.title}</h3>
        <p>${item.price}</p>

        <button onClick={() => handleRemoveFromCart(item.id)}>
          Remove
        </button>
      </div>
    ))
  )}
</section>
      {/* Products Section */}
      <section id="products" style={{ padding: "30px 20px" }}>
        <h2 style={{ textAlign: "center" }}>Our Products</h2>

        {loading && (
          <p style={{ textAlign: "center" }}>
            Loading products...
          </p>
        )}

        {error && (
          <p style={{ color: "red", textAlign: "center" }}>
            Error: {error}
          </p>
        )}

        {!loading && !error && products.length === 0 && (
          <p style={{ textAlign: "center" }}>
            No products available.
          </p>
        )}

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px"
        }}>
          {products.map((product) => (
            <div key={product.id} style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              textAlign: "center"
            }}>

              <img
                src={product.image}
                alt={product.title}
                style={{
                  width: "100%",
                  height: "180px",
                  objectFit: "contain"
                }}
              />

              <h3>{product.title}</h3>

              <p>{product.category}</p>

              <h3 style={{ color: "#2563eb" }}>
                ${product.price}
              </h3>

              <button
  onClick={() => handleAddToCart(product)}
  style={{
    backgroundColor: "#2563eb",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }}
>
  Add to Cart
</button>

            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        backgroundColor: "#1e40af",
        color: "white",
        textAlign: "center",
        padding: "20px"
      }}>
        © 2026 ShopEasy. All rights reserved.
      </footer>

    </div>
  );
}

export default App;