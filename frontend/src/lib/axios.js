import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: import.meta.env.MODE === "development" ? "http://localhost:5001/api" : "https://global-chat-chat-app-62jk.vercel.app/api",
  withCredentials: true,
});
