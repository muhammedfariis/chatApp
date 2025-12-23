import { useState } from "react";
import { verifyOtp } from "../api/authApi";
import "../assets/auth.css";

export default function OtpCard({ phone }) {
  const [otp, setOtp] = useState("");

  const handleVerify = async () => {
    const res = await verifyOtp({ phone, otp });
    localStorage.setItem("token", res.data.token);
    window.location.href = "/chat";
  };

  return (
    <div className="auth-card">
      <h2>Verify OTP</h2>
      <input
        placeholder="Enter OTP"
        onChange={(e) => setOtp(e.target.value)}
      />
      <button onClick={handleVerify}>Verify</button>
    </div>
  );
}
