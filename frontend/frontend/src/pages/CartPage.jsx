import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion"; // 👈 added animation
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaShoppingCart } from "react-icons/fa"; // 👈 add this at the top with other imports


const CartPage = () => {
  const { cart, fetchCart, removeFromCart, updateQuantity, clearCart } =
    useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [showConfirm, setShowConfirm] = useState(false);

  // ✅ Fetch user cart when logged in
  useEffect(() => {
    if (user?._id) {
      fetchCart();
    }
  }, [user]);

  // ✅ If user is not logged in
  if (!user?._id) {
    return (
      <p className="text-center mt-10 text-lg text-gray-600">
        Please log in to view your cart 🛒
      </p>
    );
  }

  // ✅ If cart is empty
  if (!cart || cart.length === 0) {
    return (
      <div className="text-center mt-10 text-lg text-gray-600">
        Your cart is empty 🛒
        <div className="mt-4">
          <button
            onClick={() => navigate("/products")}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
          >
            🛍 Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  // ✅ Calculate total
  const total = cart.reduce(
    (sum, item) => sum + (item.productId?.price || 0) * item.quantity,
    0
  );

  // ✅ Remove item
  const handleRemove = async (productId) => {
    try {
      await removeFromCart(productId);
      toast.info("Item removed from cart");
    } catch (err) {
      console.error("Error removing from cart:", err);
      toast.error("Failed to remove item");
    }
  };

  // ✅ Change quantity
  const handleQuantityChange = async (productId, newQty) => {
    if (newQty < 1) return;
    try {
      await updateQuantity(productId, newQty);
    } catch (err) {
      console.error("Error updating quantity:", err);
      toast.error("Failed to update quantity");
    }
  };

  // ✅ Confirm + clear entire cart
  const handleClearCart = async () => {
    setShowConfirm(false);
    try {
      await clearCart();
      toast.success("Cart cleared successfully!");
    } catch (err) {
      console.error("Error clearing cart:", err);
      toast.error("Failed to clear cart");
    }
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800 flex items-center justify-center gap-2">
        <FaShoppingCart className="text-blue-600 text-4xl" /> Your Cart
      </h2>

      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-xl p-6">
        {cart.map((item) => (
          <div
            key={item.productId?._id}
            className="flex items-center justify-between border-b py-4"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.productId?.image}
                alt={item.productId?.name}
                className="w-16 h-16 object-cover rounded-md"
              />
              <div>
                <h3 className="font-semibold text-lg text-gray-800">
                  {item.productId?.name}
                </h3>
                <p className="text-sm text-gray-500">
                  ${item.productId?.price}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() =>
                  handleQuantityChange(item.productId?._id, item.quantity - 1)
                }
                className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300 text-lg"
              >
                −
              </button>

              <span className="w-6 text-center font-medium">
                {item.quantity}
              </span>

              <button
                onClick={() =>
                  handleQuantityChange(item.productId?._id, item.quantity + 1)
                }
                className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300 text-lg"
              >
                +
              </button>
            </div>

            <div className="text-right">
              <p className="font-semibold text-gray-800">
                ${(item.productId?.price * item.quantity).toFixed(2)}
              </p>
              <button
                onClick={() => handleRemove(item.productId?._id)}
                className="text-red-500 hover:text-red-700 text-sm font-medium mt-1"
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        {/* ✅ Total */}
        <div className="flex justify-between items-center mt-6 border-t pt-4">
          <h3 className="text-xl font-bold text-gray-700">Total:</h3>
          <span className="text-2xl font-extrabold text-blue-600">
            ${total.toFixed(2)}
          </span>
        </div>

        {/* ✅ Buttons */}
        <div className="flex flex-col md:flex-row gap-4 mt-6">
          <button
            onClick={() => navigate("/products")}
            className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 font-semibold transition"
          >
            🛍 Continue Shopping
          </button>

          <button
            onClick={() => toast.success("Proceeding to checkout...")}
            className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-semibold transition"
          >
            Proceed to Checkout
          </button>

          <button
            onClick={() => setShowConfirm(true)} // 👈 open animated modal
            className="flex-1 bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 font-semibold transition"
          >
            🗑 Clear Cart
          </button>
        </div>
      </div>

      {/* ✅ Animated Confirmation Modal */}
      <AnimatePresence>
        {showConfirm && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center bg-black/60 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white p-6 rounded-xl shadow-lg text-center max-w-sm"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <h3 className="text-lg font-semibold mb-4 text-gray-800">
                Are you sure?
              </h3>
              <p className="text-gray-600 mb-6">
                This will remove all items from your cart.
              </p>
              <div className="flex justify-center gap-4">
                <button
                  onClick={handleClearCart}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                >
                  Yes, Clear
                </button>
                <button
                  onClick={() => setShowConfirm(false)}
                  className="bg-gray-300 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CartPage;
