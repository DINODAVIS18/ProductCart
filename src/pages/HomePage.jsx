import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../reducer/slice/cartSlice";
import { getProducts, searchProducts } from "../data/api/productsApi";
import ProductCard from "../component/ProductCard";

const HomePage = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (query.trim() !== "") return;
    setLoading(true);
    getProducts()
      .then((data) => {
        setProducts(data);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [query]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) {
      return;
    }
    setLoading(true);
    searchProducts(query)
      .then((data) => {
        setProducts(data);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleAddToCart = (product) => {
    const alreadyInCart = cartItems.some((item) => item.id === product.id);

    if (alreadyInCart) {
      setInfoType("error");
      alert("Duplicate products are not allowed");
      return;
    }

    dispatch(addToCart(product));
    setInfoType("success");
    alert(`${product.title} added to the cart successfully`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <form
        className="flex flex-col sm:flex-row gap-3 mb-4"
        onSubmit={handleSearch}
      >
        <input
          type="text"
          placeholder="Search product"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-md bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition"
        >
          Search
        </button>
      </form>

      {loading && (
        <p className="text-sm text-center mt-6 text-gray-600">Loading...</p>
      )}
      {error && (
        <p className="text-sm text-red-600 text-center mb-6">{error}</p>
      )}

      {!loading && !error && (
        <div className="grid gap-10 sm:gap-6  grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={handleAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;
