const express = require("express");
const userrouter = express.Router();
const verifyAdmin = require("../middleware/authAdmin");

const {
  userSignup,
  userLogin,
  verifyemail,
  verifytoken,
  updateProfile,
  product,
  deleteProduct,
  updateProduct,
  getAllProducts,
  createOrder,
  getUserOrders,
  updateOrderStatus,
} = require("../controller/user.controller");

const { Product } = require("../model/user.model");
const { usermodel } = require("../model/user.model");
const { Order } = require("../model/order.model");

// ===================== AUTH ROUTES =====================
userrouter.post("/signup", userSignup);
userrouter.post("/login", userLogin);
userrouter.get("/verify", verifytoken);
userrouter.get("/verify/email/:email", verifyemail);

// ===================== PRODUCT ROUTES =====================
userrouter.post("/product", verifyAdmin, product);
userrouter.delete("/product/:id", verifyAdmin, deleteProduct);
userrouter.put("/product/:id", verifyAdmin, updateProduct);
userrouter.get("/getproducts", getAllProducts);

// ✅ Fetch all products (already works fine)
userrouter.get("/products", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json({ status: true, products });
  } catch (error) {
    console.error("Error fetching products:", error.message);
    res.status(500).json({ status: false, message: "Failed to fetch products" });
  }
});

// ===================== USER ROUTES =====================
userrouter.get("/all", async (req, res) => {
  try {
    const allUsers = await usermodel.find();
    res.status(200).json({
      status: true,
      totalUsers: allUsers.length,
      users: allUsers,
    });
  } catch (err) {
    console.error("Error fetching users:", err);
    res.status(500).json({ status: false, message: "Failed to fetch users" });
  }
});

// ===================== ORDER ROUTES =====================

// ✅ Create an order
userrouter.post("/orders", createOrder);

// ✅ Get orders for a specific user
userrouter.get("/orders/:userId", getUserOrders);


userrouter.put("/orders/:id", verifyAdmin, updateOrderStatus);


userrouter.get("/orders", async (req, res) => {
  try {
    const allOrders = await Order.find();
    const pendingOrders = allOrders.filter((o) => o.status === "pending");
    res.status(200).json({
      status: true,
      totalOrders: allOrders.length,
      pendingOrders: pendingOrders.length,
      orders: allOrders,
    });
  } catch (err) {
    console.error("Error fetching orders:", err);
    res.status(500).json({ status: false, message: "Failed to fetch orders" });
  }
});

const { Cart } = require("../model/cart.model");

// ✅ Add item to cart
// ✅ Add item to cart (with debug logs)
userrouter.post("/cart/:userId", async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    console.log("🛒 Add to Cart:", { userId: req.params.userId, productId, quantity });

    let cart = await Cart.findOne({ userId: req.params.userId });
    if (!cart) {
      console.log("🆕 Creating new cart...");
      cart = new Cart({ userId: req.params.userId, items: [{ productId, quantity }] });
    } else {
      const itemIndex = cart.items.findIndex(
        (item) => item.productId.toString() === productId
      );
      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += quantity;
      } else {
        cart.items.push({ productId, quantity });
      }
    }

    await cart.save();
    console.log("✅ Cart saved successfully!");
    res.status(200).json({ status: true, cart });
  } catch (err) {
    console.error("💥 CART ERROR:", err);
    res.status(500).json({ status: false, message: "Failed to update cart" });
  }
});

// ✅ Get user cart
userrouter.get("/cart/:userId", async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId }).populate("items.productId");
    res.status(200).json({ status: true, cart: cart || { items: [] } });
  } catch (err) {
    res.status(500).json({ status: false, message: "Failed to fetch cart" });
  }
});

// ✅ Remove item from cart
userrouter.delete("/cart/:userId/:productId", async (req, res) => {
  try {
    const { userId, productId } = req.params;
    const cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ status: false, message: "Cart not found" });

    cart.items = cart.items.filter((item) => item.productId.toString() !== productId);
    await cart.save();
    res.status(200).json({ status: true, cart });
  } catch (err) {
    res.status(500).json({ status: false, message: "Failed to remove item" });
  }
});

// ✅ Update item quantity in cart
userrouter.put("/cart/:userId/:productId", async (req, res) => {
  try {
    const { quantity } = req.body;
    const { userId, productId } = req.params;

    let cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ status: false, message: "Cart not found" });

    const item = cart.items.find(
      (item) => item.productId.toString() === productId
    );
    if (!item) return res.status(404).json({ status: false, message: "Item not found in cart" });

    // 👇 Update quantity, but ensure it's at least 1
    item.quantity = Math.max(1, quantity);

    await cart.save();
    res.status(200).json({ status: true, cart });
  } catch (err) {
    console.error("Error updating cart quantity:", err);
    res.status(500).json({ status: false, message: "Failed to update cart quantity" });
  }
});
// ✅ Update item quantity
userrouter.put("/cart/:userId", async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const { userId } = req.params;
    const cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ status: false, message: "Cart not found" });

    const item = cart.items.find((item) => item.productId.toString() === productId);
    if (!item) return res.status(404).json({ status: false, message: "Item not found" });

    item.quantity = quantity;
    await cart.save();

    res.status(200).json({ status: true, cart });
  } catch (err) {
    console.error("Update quantity error:", err);
    res.status(500).json({ status: false, message: "Failed to update quantity" });
  }
});

// ✅ Clear entire cart
userrouter.delete("/cart/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    await Cart.findOneAndUpdate({ userId }, { $set: { items: [] } });
    res.status(200).json({ status: true, message: "Cart cleared successfully" });
  } catch (err) {
    console.error("Clear cart error:", err);
    res.status(500).json({ status: false, message: "Failed to clear cart" });
  }
});


module.exports = userrouter;
