import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import { FaShoppingCart, FaEye } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:2004/user/getproducts");
        setProducts(res.data.products || []);
      } catch (error) {
        console.error("Error fetching products:", error);
        toast.error("Failed to load products");
      }
    };
    fetchProducts();
  }, []);

  // ✅ Add product to user's backend cart
  const handleAddToCart = async (product) => {
    if (!user?._id) {
      toast.warn("Please log in to add items to your cart!");
      return;
    }

    try {
      await addToCart(product._id, 1); // use CartContext backend function
      toast.success(`${product.name} added to your cart 🛒`, {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: true,
        theme: "colored",
      });
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.error("Failed to add item to cart");
    }
  };

  return (
    <>
      <ToastContainer />

      <div className="p-8 bg-gray-50 min-h-screen">
        <h1 className="text-3xl font-extrabold mb-8 text-center text-gray-800">
          🛍️ Explore Our Products
        </h1>

        {products.length === 0 ? (
          <p className="text-center text-gray-500">No products available yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <div
                key={product._id}
                className="bg-white rounded-2xl shadow-md hover:shadow-lg hover:-translate-y-1 transition transform duration-200 overflow-hidden"
              >
                <div className="relative group">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-56 object-cover"
                  />
                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="absolute top-3 right-3 bg-white/80 text-gray-700 p-2 rounded-full opacity-0 group-hover:opacity-100 transition"
                    title="Quick View"
                  >
                    <FaEye />
                  </button>
                </div>

                <div className="p-5 flex flex-col justify-between h-[220px]">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900 truncate">
                      {product.name}
                    </h2>
                    <p className="text-gray-500 text-sm mt-1 line-clamp-2">
                      {product.description}
                    </p>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <span className="text-xl font-bold text-blue-600">
                      ${product.price}
                    </span>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex items-center gap-2 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                      <FaShoppingCart /> Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 🔍 Quick View Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-[90%] md:w-[500px] shadow-lg overflow-hidden animate-fadeIn">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="w-full h-64 object-cover"
            />
            <div className="p-5">
              <h2 className="text-2xl font-bold text-gray-800">
                {selectedProduct.name}
              </h2>
              <p className="text-gray-600 mt-2">{selectedProduct.description}</p>
              <p className="text-2xl text-blue-600 font-bold mt-4">
                ${selectedProduct.price}
              </p>

              <div className="flex justify-between mt-6">
                <button
                  onClick={() => handleAddToCart(selectedProduct)}
                  className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  <FaShoppingCart /> Add to Cart
                </button>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="bg-gray-300 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-400"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Products;
