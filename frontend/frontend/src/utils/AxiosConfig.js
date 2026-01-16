import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:2004/user", // your backend base URL
});

// Attach token for admin routes
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("auth_token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export default API;
