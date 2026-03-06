import axios from "axios";
import { getToken } from "../Auth";

export const Base_URL = "http://localhost:8080";

export const myAxios = axios.create({
  baseURL: Base_URL,
});

export const privateAxios = axios.create({
  baseURL: Base_URL,
});

// Request Interceptor
privateAxios.interceptors.request.use(
  (config) => {
    const token = getToken();
    console.log("Token:", token);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;   // 🔴 VERY IMPORTANT
  },
  (error) => {
    return Promise.reject(error);
  });


  