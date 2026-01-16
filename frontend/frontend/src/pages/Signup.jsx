import React, { useState } from "react";
import Button from "../component/primary component/button/Button";
import Input from "../component/primary component/input/Input";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook, FaEye, FaEyeSlash } from "react-icons/fa";

// ✅ Validation schema
const schema = yup.object().shape({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password"), null], "Passwords must match")
    .required("Confirm Password is required"),
  phoneNumber: yup
    .string()
    .matches(/^[0-9]+$/, "Phone number is not valid")
    .min(10, "Phone number must be at least 10 digits")
    .required("Phone number is required"),
  role: yup.string().required("Please select a role"),
  secretCode: yup.string().when("role", {
    is: "admin",
    then: (schema) => schema.required("Admin secret code is required"),
  }),
});

const Signup = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // 👁️ Password visibility toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // ✅ Hook form setup
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onChange",
  });

  const selectedRole = watch("role"); // 👀 watch selected role

  // ✅ Submit handler
  const Register = async (data) => {
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:2004/user/signup", {
        name: data.name,
        email: data.email,
        password: data.password,
        role: data.role,
        secretCode: data.secretCode || "",
      });

      toast.success(res.data?.message);
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      let errormessage = err.response?.data?.message || "Something went wrong";
      toast.error(errormessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen flex justify-center items-center bg-blue-50 p-4">
      <div className="w-full sm:w-[90%] md:w-[70%] lg:w-[50%] xl:w-[40%] bg-white shadow-md rounded-md p-6">
        <h1 className="text-center text-2xl md:text-3xl font-bold mb-2">
          Create an Account
        </h1>
        <p className="text-center text-gray-600 mb-6 text-sm md:text-base">
          Already have an account?{" "}
          <span
            className="text-red-400 cursor-pointer"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>

        <form onSubmit={handleSubmit(Register)} className="space-y-5">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block font-medium">
              Name
            </label>
            <Input
              name="name"
              type="text"
              {...register("name")}
              placeholder="Enter your full name"
              style="w-full border border-gray-400 px-3 py-2"
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block font-medium">
              Email
            </label>
            <Input
              name="email"
              type="email"
              {...register("email")}
              placeholder="Enter your email"
              style="w-full border border-gray-400 px-3 py-2"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}
          </div>

          {/* Role Selector */}
          <div>
            <label htmlFor="role" className="block font-medium">
              Role
            </label>
            <select
              {...register("role")}
              className="w-full border border-gray-400 px-3 py-2 rounded"
            >
              <option value="">Select role</option>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
            {errors.role && (
              <p className="text-red-500 text-sm">{errors.role.message}</p>
            )}
          </div>

          {/* Admin Secret Code (only visible when admin) */}
          {selectedRole === "admin" && (
            <div>
              <label htmlFor="secretCode" className="block font-medium">
                Admin Secret Code
              </label>
              <Input
                name="secretCode"
                type="text"
                {...register("secretCode")}
                placeholder="Enter admin secret code"
                style="w-full border border-gray-400 px-3 py-2"
              />
              {errors.secretCode && (
                <p className="text-red-500 text-sm">
                  {errors.secretCode.message}
                </p>
              )}
            </div>
          )}

          {/* Password */}
          <div>
            <label htmlFor="password" className="block font-medium">
              Password
            </label>
            <div className="relative">
              <Input
                name="password"
                type={showPassword ? "text" : "password"}
                {...register("password")}
                placeholder="Enter password"
                style="w-full border border-gray-400 px-3 py-2 pr-10"
              />
              <span
                className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-600"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password.message}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="confirmPassword" className="block font-medium">
              Confirm Password
            </label>
            <div className="relative">
              <Input
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                {...register("confirmPassword")}
                placeholder="Confirm password"
                style="w-full border border-gray-400 px-3 py-2 pr-10"
              />
              <span
                className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-600"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor="phoneNumber" className="block font-medium">
              Phone Number
            </label>
            <Input
              name="phoneNumber"
              type="text"
              {...register("phoneNumber")}
              placeholder="Enter phone number"
              style="w-full border border-gray-400 px-3 py-2"
            />
            {errors.phoneNumber && (
              <p className="text-red-500 text-sm">
                {errors.phoneNumber.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <Button
            loading={loading}
            type="submit"
            style="w-full bg-black text-white h-[50px] rounded-md"
            text="Create Account"
          />

          <p className="text-center text-xs md:text-sm">
            By creating an account, you agree to our{" "}
            <span className="text-red-400">Terms of Service</span>
          </p>

          <hr className="border-t border-gray-300 my-4" />

          <p className="text-center text-sm md:text-base">
            Or create account using:
          </p>

          <Button style="w-full h-[50px] border-2 border-gray-300 flex items-center justify-center gap-2">
            <FcGoogle size={22} />
            <span className="text-red-500">Continue with Google</span>
          </Button>

          <Button style="w-full h-[50px] border-2 border-gray-300 text-blue-600 gap-2 mt-3">
            <FaFacebook size={22} />
            <span className="text-red-500">Continue with Facebook</span>
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
