import { useState } from "react";
import { motion } from "framer-motion";
import { registerUser, sendOtp } from "../api/authApi";
import "../assets/auth.css";

export default function AuthCard({ setStep, setPhone }) {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    username: "",
    email: "",
    phone: "",
    password: ""
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.phone) return alert("Phone is required");

    if (!isLogin && (!form.username || !form.email || !form.password)) {
      return alert("All fields required");
    }

    try {
      setLoading(true);

      if (isLogin) {
        await sendOtp(form.phone);
        setPhone(form.phone);
        setStep("otp");
      } else {
        await registerUser(form);
        alert("Registration successful. Please login.");
        setIsLogin(true);
      }
    } catch (err) {
      alert(err.response?.data?.messege || "Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div className="auth-card">
      <h2>{isLogin ? "Login" : "Register"}</h2>

      {!isLogin && (<>
          <input name="username" placeholder="Username" onChange={handleChange} />
          <input name="email" placeholder="Email" onChange={handleChange} />
        </>
      )}

      <input name="phone" placeholder="Phone" onChange={handleChange} />

      {!isLogin && (
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />
      )}

      <button onClick={handleSubmit} disabled={loading}>
        {loading ? "Please wait..." : isLogin ? "Send OTP" : "Register"}
      </button>

      <p onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? "Create account" : "Already have account?"}
      </p>
    </motion.div>
  );
}
