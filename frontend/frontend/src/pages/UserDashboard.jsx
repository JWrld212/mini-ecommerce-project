// src/pages/UserDashboard.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Menu, X, LogOut, User, Home, ShoppingBag } from "lucide-react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const UserDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const [orders, setOrders] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // ✅ Fetch user orders
  const fetchOrders = async (userId) => {
    if (!userId) {
      console.warn("No user ID found — cannot fetch orders");
      return;
    }
    try {
      const res = await axios.get(`http://localhost:2004/user/orders/${userId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("auth_token")}`,
        },
      });
      setOrders(res.data.orders || []);
    } catch (error) {
      console.error("Error fetching orders:", error);
      toast.error("Failed to load orders");
    }
  };

  // ✅ Load user info & orders
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (!savedUser) {
      navigate("/login");
      return;
    }
    setUser(savedUser);
    fetchOrders(savedUser._id);
  }, [navigate]);

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("user");
    toast.info("You have logged out");
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`fixed md:static top-0 left-0 h-full bg-white shadow-md p-6 transform transition-transform duration-300 z-50 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } w-64`}
      >
        <div className="flex justify-between items-center mb-6 md:hidden">
          <h2 className="text-xl font-semibold text-blue-700">My Dashboard</h2>
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-gray-600 hover:text-blue-600"
          >
            <X size={24} />
          </button>
        </div>

        <ul className="space-y-3">
          <li
            onClick={() => setActiveTab("home")}
            className={`flex items-center gap-2 p-2 rounded-md cursor-pointer ${
              activeTab === "home"
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-blue-100"
            }`}
          >
            <Home size={18} /> Home
          </li>

          <li
            onClick={() => setActiveTab("orders")}
            className={`flex items-center gap-2 p-2 rounded-md cursor-pointer ${
              activeTab === "orders"
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-blue-100"
            }`}
          >
            <ShoppingBag size={18} /> My Orders
          </li>

          <li
            onClick={() => setActiveTab("profile")}
            className={`flex items-center gap-2 p-2 rounded-md cursor-pointer ${
              activeTab === "profile"
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-blue-100"
            }`}
          >
            <User size={18} /> Profile
          </li>

          <li
            onClick={handleLogout}
            className="flex items-center gap-2 p-2 rounded-md cursor-pointer text-red-500 hover:bg-red-100"
          >
            <LogOut size={18} /> Logout
          </li>
        </ul>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <button
          onClick={() => setSidebarOpen(true)}
          className="md:hidden mb-4 text-gray-700 hover:text-blue-700"
        >
          <Menu size={28} />
        </button>

        {activeTab === "home" && (
          <section>
            <h1 className="text-3xl font-bold text-blue-700 mb-4">
              Welcome, {user?.name || "User"}
            </h1>
            <p className="text-gray-600">
              You can view your orders, manage your profile, and explore new
              updates right here.
            </p>
          </section>
        )}

        {activeTab === "orders" && (
          <section>
            <h2 className="text-2xl font-semibold text-blue-600 mb-4">
              My Orders
            </h2>
            {orders.length === 0 ? (
              <p className="text-gray-600 text-center">No orders found.</p>
            ) : (
              <table className="w-full border border-gray-200">
                <thead>
                  <tr className="bg-gray-50 text-left">
                    <th className="p-3 border-b">Order ID</th>
                    <th className="p-3 border-b">Status</th>
                    <th className="p-3 border-b">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order._id}>
                      <td className="p-3 border-b">{order._id}</td>
                      <td className="p-3 border-b capitalize">
                        {order.status}
                      </td>
                      <td className="p-3 border-b">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        )}

        {activeTab === "profile" && (
          <section>
            <h2 className="text-2xl font-semibold text-blue-600 mb-4">
              My Profile
            </h2>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <p>
                <strong>Name:</strong> {user?.name}
              </p>
              <p>
                <strong>Email:</strong> {user?.email}
              </p>
              <p>
                <strong>Role:</strong> {user?.role}
              </p>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default UserDashboard;
