import "./App.css";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Products from "./pages/Products";
import UserDashboard from "./pages/UserDashboard";
import Layout from "./layout/Layout";
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext"
import CartPage from "./pages/CartPage";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
      <ToastContainer />

      <Routes>
        
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/userdashboard" element={<UserDashboard />} />
          <Route path="/cart" element={<CartPage/>} />
        </Route>

        
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
