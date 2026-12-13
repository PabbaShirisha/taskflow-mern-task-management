import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" }
});

export const getTasks = (params = {}) => api.get("/tasks", { params });
export const getStats = () => api.get("/tasks/stats");
export const createTask = (payload) => api.post("/tasks", payload);
export const updateTask = (id, payload) => api.put(`/tasks/${id}`, payload);
export const deleteTask = (id) => api.delete(`/tasks/${id}`);

export const getErrorMessage = (error) =>
  error.response?.data?.message || error.message || "Something went wrong";
