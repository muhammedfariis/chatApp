import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000/api/authentication"
});

export const sendOtp = (phone) =>
  API.post("/login/otp", { phone });

export const verifyOtp = (data) =>
  API.post("/login/otp/verify", data);

export const registerUser = (data) =>
  API.post("/register", data);

