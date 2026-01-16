// context/CartContext.jsx
import { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";
import { AuthContext } from "./AuthContext";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const { user } = useContext(AuthContext);

  // ✅ Fetch cart from backend
  const fetchCart = async () => {
    if (!user?._id) return;
    try {
      const res = await axios.get(`http://localhost:2004/user/cart/${user._id}`);
      setCart(res.data.cart?.items || []);
    } catch (err) {
      console.error("Error fetching cart:", err);
    }
  };

  // ✅ Add to cart
  const addToCart = async (productId, quantity = 1) => {
    if (!user?._id) return alert("Please login first");
    try {
      await axios.post(`http://localhost:2004/user/cart/${user._id}`, {
        productId,
        quantity,
      });
      fetchCart();
    } catch (err) {
      console.error("Add to cart error:", err);
    }
  };

  // ✅ Remove from cart
  const removeFromCart = async (productId) => {
    try {
      await axios.delete(`http://localhost:2004/user/cart/${user._id}/${productId}`);
      fetchCart();
    } catch (err) {
      console.error("Remove cart error:", err);
    }
  };

  // ✅ Update item quantity (+/-)
  const updateQuantity = async (productId, quantity) => {
    try {
      await axios.put(`http://localhost:2004/user/cart/${user._id}`, {
        productId,
        quantity,
      });
      fetchCart();
    } catch (err) {
      console.error("Error updating quantity:", err);
    }
  };

  // ✅ Clear entire cart
  const clearCart = async () => {
    try {
      await axios.delete(`http://localhost:2004/user/cart/${user._id}`);
      setCart([]);
    } catch (err) {
      console.error("Error clearing cart:", err);
    }
  };

  // Auto-fetch on user login/change
  useEffect(() => {
    fetchCart();
  }, [user]);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, fetchCart }}
    >
      {children}
    </CartContext.Provider>
  );
};
