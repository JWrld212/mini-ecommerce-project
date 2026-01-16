// controller/user.controller.js
const { usermodel, Product } = require("../model/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cloudinary = require("../utils/cloudinary"); 

//**

// user signup
const userSignup = async (req, res) => {
  try {
    console.log("Signup request body:", req.body);

    const { name, email, password, role, secretCode } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "All fields are mandatory", status: false });
    }

    // Check if user already exists
    const existingUser = await usermodel.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "User already exists", status: false });
    }

    // ✅ Verify Admin Secret Code if signing up as admin
    if (role === "admin") {
      if (secretCode !== process.env.ADMIN_CODE) {
        return res
          .status(403)
          .json({ message: "Invalid admin code", status: false });
      }
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = await usermodel.create({
      name,
      email,
      password: hashedPassword,
      verified: true,
      role: role || "user",
    });

    if (newUser) {
      return res.status(200).json({
        message: "Signup successful",
        status: true,
        user: newUser,
      });
    }

    return res
      .status(500)
      .json({ message: "Failed to create user", status: false });
  } catch (error) {
    console.error("SIGNUP ERROR:", error);
    return res.status(500).json({ message: error.message, status: false });
  }
};


/**
 * User Login
 */
const userLogin = async (req, res) => {
  try {
    console.log("LOGIN BODY:", req.body);

    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are mandatory" });
    }

    const existuser = await usermodel.findOne({ email });
    if (!existuser) {
      return res.status(400).json({ message: "User not found" });
    }

    const passwordMatch = await bcrypt.compare(password, existuser.password);
    if (!passwordMatch) {
      return res.status(400).json({ message: "Wrong password" });
    }

    
    const token = jwt.sign(
      {
        email: existuser.email,
        _id: existuser._id,
        role: existuser.role, // 👈 important
      },
      process.env.JWT_SECRETKEY || "devSecretKey",
      { expiresIn: "1h" }
    );
    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        _id: existuser._id,
        email: existuser.email,
        name: existuser.name,
        role: existuser.role, // 👈 include this
      },
    });
  } catch (error) {
    console.error("LOGIN ERROR:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

/**
 * Verify Email (placeholder)
 */
const verifyemail = (req, res) => {
  res.json({ message: "Verify email route not implemented yet" });
};

/**
 * Verify Token (placeholder)
 */
const verifytoken = (req, res) => {
  res.json({ message: "Verify token route not implemented yet" });
};

/**
 * Update Profile (placeholder)
 */
const updateProfile = (req, res) => {
  res.json({ message: "Update profile route not implemented yet" });
};

/**
 * ✅ Product Upload (with Cloudinary)
 */
const product = async (req, res) => {
  try {
    const { name, description, price, imageBase64 } = req.body;

    if (!name || !description || !price || !imageBase64) {
      return res
        .status(400)
        .json({ message: "All fields are required", status: false });
    }

    // Upload image to Cloudinary
    const uploadResponse = await cloudinary.uploader.upload(imageBase64, {
      folder: "products",
    });

    // Save product in MongoDB
    const newProduct = await Product.create({
      name,
      description,
      price,
      image: uploadResponse.secure_url, // Cloudinary image link
    });

    res.status(201).json({
      message: "Product uploaded successfully",
      status: true,
      product: newProduct,
    });
  } catch (error) {
    console.error("PRODUCT UPLOAD ERROR:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
};
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting product", error });
  }
};
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, imageBase64 } = req.body;

    // find product
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    let imageUrl = product.image;

    if (imageBase64) {
      const uploadResponse = await cloudinary.uploader.upload(imageBase64, {
        folder: "products",
      });
      imageUrl = uploadResponse.secure_url;
    }

    // update product
    product.name = name || product.name;
    product.price = price || product.price;
    product.image = imageUrl;

    await product.save();

    res.status(200).json({
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({ message: "Error updating product" });
  }
};

const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json({ status: true, products });
  } catch (error) {
    res.status(500).json({ message: "Error fetching products", error });
  }
};



const { Order } = require("../model/order.model");

// ✅ Create an Order
const createOrder = async (req, res) => {
  try {
    const { userId, items, totalPrice } = req.body;

    if (!userId || !items || items.length === 0) {
      return res.status(400).json({ message: "Missing order details" });
    }

    const newOrder = await Order.create({
      userId,
      items,
      totalPrice,
      status: "pending",
    });

    res.status(201).json({ message: "Order created", order: newOrder });
  } catch (error) {
    console.error("CREATE ORDER ERROR:", error);
    res.status(500).json({ message: "Error creating order", error });
  }
};

const getUserOrders = async (req, res) => {
  try {
    const { userId } = req.params;

    const orders = await Order.find({ userId })
      .populate("items.productId", "name price image")
      .sort({ createdAt: -1 });

    if (!orders || orders.length === 0) {
      return res.status(404).json({ message: "No orders found" });
    }

    res.status(200).json({ orders });
  } catch (error) {
    console.error("FETCH ORDERS ERROR:", error);
    res.status(500).json({ message: "Error fetching orders", error });
  }
};

// ✅ Update Order Status (optional for admin)
const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(id, { status }, { new: true });

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json({ message: "Order status updated", order });
  } catch (error) {
    res.status(500).json({ message: "Error updating order status", error });
  }
};

module.exports = {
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
};
