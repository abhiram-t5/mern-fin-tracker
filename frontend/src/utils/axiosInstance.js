import axios from "axios";
import { BASE_URL } from "./apiPaths.js";

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        localStorage.removeItem("token");
        window.location.href = "/login";
      }
      else if (error.response.status === 500) {
        console.error("Internal Server Error");
      }
    }
    else if (error.code === "ECONNABORTED") {
      console.error("Request timed out");
    }
    else if (error.code === "ERR_NETWORK") {
      console.error("Network Error");
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;