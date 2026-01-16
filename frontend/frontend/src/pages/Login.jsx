import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Input from "../component/primary component/input/Input";
import Button from "../component/primary component/button/Button";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Login = () => {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [userdetail, setUserdetail] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleInputchange = (e) => {
    const { name, value } = e.target;
    setUserdetail({ ...userdetail, [name]: value });
  };

  const loginuser = async () => {
    try {
      setLoading(true);

      const res = await axios.post("http://localhost:2004/user/login", userdetail);
      toast.success(res.data?.message);

      // ✅ Step 4: store token and user data globally (for role check later)
      localStorage.setItem("auth_token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // ✅ Step 4: Check user role and redirect accordingly
      if (res.data.user?.role === "admin") {
        toast.info("Redirecting to admin dashboard...");
        setTimeout(() => navigate("/admin/dashboard"), 1500);
      } else {
        toast.info("Redirecting to user dashboard...");
        setTimeout(() => navigate("/userdashboard"), 1500);
      }
    } catch (err) {
      const errormessage = err.response?.data?.message || "Login failed";
      toast.error(errormessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen flex justify-center items-center bg-blue-50 px-4">
      <div className="w-full sm:w-[90%] md:w-[60%] lg:w-[40%] xl:w-[30%] bg-white shadow-md rounded-md p-6">
        <h1 className="text-center text-3xl font-bold mb-6 text-black">
          Login
        </h1>

        {/* Email */}
        <Input
          name="email"
          type="email"
          style="w-full border border-gray-400 px-3 py-2 mt-4"
          onChange={handleInputchange}
          value={userdetail.email}
          placeholder="Email"
        />

        {/* Password with toggle */}
        <div className="relative mt-4">
          <Input
            name="password"
            type={showPassword ? "text" : "password"}
            style="w-full border border-gray-400 px-3 py-2 pr-10"
            onChange={handleInputchange}
            value={userdetail.password}
            placeholder="Password"
          />
          <span
            className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-600"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        {/* Button */}
        <Button
          loading={loading}
          loadingText="Logging in..."
          onClick={loginuser}
          style="w-full bg-black text-white h-[50px] rounded-md mt-6"
          text="Login"
        />

        <p className="text-center mt-4 text-gray-600">
          Don’t have an account?{" "}
          <span
            className="text-red-400 cursor-pointer"
            onClick={() => navigate("/signup")}
          >
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
