import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminForm from "../component/adminform/AdminForm";
import { Menu, X } from "lucide-react";
import { toast } from "react-toastify";

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    image: null,
  });

  const handleDelete = async (id) => {
    try {
      if (!window.confirm("Are you sure you want to delete this product?"))
        return;

      await axios.delete(`http://localhost:2004/user/product/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("auth_token")}`,
        },
      });

      toast.success("✅ Product deleted successfully!");
      setLoading(true);
      await fetchProducts(); // refresh products
      setLoading(false);

      toast.success("✅ Product updated successfully!");
      fetchProducts(); // refresh
    } catch (error) {
      console.error("Error deleting product:", error);
      toast.error("❌ Failed to delete product");
    }
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price,
      image: null,
    });
  };

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image" && files?.length > 0) {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      let imageBase64 = formData.image ? await toBase64(formData.image) : null;

      await axios.put(
        `http://localhost:2004/user/product/${editingProduct._id}`,
        {
          name: formData.name,
          price: formData.price,
          imageBase64,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("auth_token")}`,
          },
        }
      );

      toast.success("✅ Product updated successfully!");
      setEditingProduct(null);
      setLoading(true);
      await fetchProducts();
      setLoading(false);
    } catch (error) {
      console.error("Error updating product:", error);
      toast.error("❌ Failed to update product");
    }
  };

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  // ✅ Fetch Products
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:2004/user/products");
      setProducts(res.data.products || []);
    } catch (error) {
      toast.error("Failed to fetch products");
    }
  };

  // ✅ Fetch Users
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:2004/user/all");
      setUsers(res.data.users || []);
    } catch (error) {
      toast.error("Failed to fetch users");
    }
  };

  // ✅ Fetch Orders
  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:2004/user/orders");
      setOrders(res.data.orders || []);
    } catch (error) {
      toast.error("Failed to fetch orders");
    }
  };

  // ✅ Load all data initially
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchProducts(), fetchUsers(), fetchOrders()]);
      setLoading(false);
    };
    loadData();
  }, []);

  // ✅ Pending Orders Count
  const pendingOrders = orders.filter(
    (order) => order.status === "pending"
  ).length;

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`fixed md:static top-0 left-0 h-full bg-white shadow-md p-6 transform transition-transform duration-300 z-50 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } w-64`}
      >
        <div className="flex justify-between items-center mb-6 md:hidden">
          <h2 className="text-xl font-semibold text-blue-700">Admin Panel</h2>
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-gray-600 hover:text-blue-600"
          >
            <X size={24} />
          </button>
        </div>

        <ul className="space-y-3">
          {[
            { id: "dashboard", label: "Dashboard" },
            { id: "products", label: "Manage Products" },
            { id: "users", label: "Users" },
          ].map((item) => (
            <li
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setSidebarOpen(false);
              }}
              className={`cursor-pointer font-medium p-2 rounded-md ${
                activeTab === item.id
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-blue-100"
              }`}
            >
              {item.label}
            </li>
          ))}
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto w-full">
        <button
          onClick={() => setSidebarOpen(true)}
          className="md:hidden mb-4 text-gray-700 hover:text-blue-700"
        >
          <Menu size={28} />
        </button>

        <h1 className="text-3xl font-bold mb-6 text-blue-700 text-center">
          Admin Dashboard
        </h1>

        {/* 👇 Render Sections */}
        {activeTab === "dashboard" && (
          <section className="bg-white shadow-md rounded-lg p-6">
            <h2 className="text-2xl font-semibold text-blue-600 mb-4">
              Overview
            </h2>
            {loading ? (
              <p className="text-gray-500 text-center py-8">Loading data...</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-blue-100 p-4 rounded-md text-center">
                  <h3 className="text-lg font-semibold">Total Products</h3>
                  <p className="text-2xl font-bold text-blue-700">
                    {products.length}
                  </p>
                </div>

                <div className="bg-green-100 p-4 rounded-md text-center">
                  <h3 className="text-lg font-semibold">Total Users</h3>
                  <p className="text-2xl font-bold text-green-700">
                    {users.length}
                  </p>
                </div>

                <div className="bg-yellow-100 p-4 rounded-md text-center">
                  <h3 className="text-lg font-semibold">Pending Orders</h3>
                  <p className="text-2xl font-bold text-yellow-700">
                    {pendingOrders}
                  </p>
                </div>
              </div>
            )}
          </section>
        )}

        {activeTab === "products" && (
          <>
            <section className="bg-white shadow-md rounded-lg p-6 mb-8">
              <h2 className="text-2xl font-semibold text-blue-600 mb-4">
                Add New Product
              </h2>
              <AdminForm onUploadSuccess={fetchProducts} />
            </section>

            <section className="bg-white shadow-md rounded-lg p-6">
              <h2 className="text-2xl font-semibold text-blue-600 mb-4">
                Product List
              </h2>

              {loading ? (
                <p className="text-gray-500 text-center py-8">Loading...</p>
              ) : products.length === 0 ? (
                <p className="text-gray-600 text-center">No products found.</p>
              ) : (
                <table className="w-full border border-gray-200">
                  <thead>
                    <tr className="bg-gray-50 text-left">
                      <th className="p-3 border-b">Name</th>
                      <th className="p-3 border-b">Price</th>
                      <th className="p-3 border-b">Image</th>
                      <th className="p-3 border-b">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product._id}>
                        <td className="p-3 border-b">{product.name}</td>
                        <td className="p-3 border-b">${product.price}</td>
                        <td className="p-3 border-b">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-12 h-12 object-cover rounded"
                          />
                        </td>
                        <td className="p-3 border-b">
                          <button
                            onClick={() => handleEditClick(product)}
                            className="bg-blue-500 text-white px-3 py-1 rounded mr-2"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(product._id)}
                            className="bg-red-500 text-white px-3 py-1 rounded"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </section>
            {editingProduct && (
              <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
                <form
                  onSubmit={handleEditSubmit}
                  className="bg-white p-6 rounded-lg shadow-lg w-96"
                >
                  <h3 className="text-xl font-semibold mb-4 text-blue-700">
                    Edit Product
                  </h3>

                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="border w-full mb-3 px-3 py-2 rounded"
                  />

                  <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    value={formData.price}
                    onChange={handleInputChange}
                    className="border w-full mb-3 px-3 py-2 rounded"
                  />

                  <input
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={handleInputChange}
                    className="border w-full mb-4 px-3 py-2 rounded"
                  />

                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingProduct(null)}
                      className="bg-gray-400 text-white px-4 py-2 rounded"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-blue-600 text-white px-4 py-2 rounded"
                    >
                      Update
                    </button>
                  </div>
                </form>
              </div>
            )}
          </>
        )}

        {activeTab === "users" && (
          <section className="bg-white shadow-md rounded-lg p-6">
            <h2 className="text-2xl font-semibold text-blue-600 mb-4">Users</h2>

            {loading ? (
              <p className="text-gray-500 text-center py-8">Loading users...</p>
            ) : users.length === 0 ? (
              <p className="text-gray-600 text-center">No users found.</p>
            ) : (
              <table className="w-full border border-gray-200">
                <thead>
                  <tr className="bg-gray-50 text-left">
                    <th className="p-3 border-b">Name</th>
                    <th className="p-3 border-b">Email</th>
                    <th className="p-3 border-b">Role</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user._id}>
                      <td className="p-3 border-b">{user.name}</td>
                      <td className="p-3 border-b">{user.email}</td>
                      <td className="p-3 border-b capitalize">
                        {user.role || "user"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
