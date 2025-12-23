import { useState } from "react";
import AuthCard from "../components/authencard";
import OtpCard from "../components/otpCard";

export default function AuthPage() {
  const [step, setStep] = useState("login");
  const [phone, setPhone] = useState("");

  return (
    <>
      {step === "login" && (
        <AuthCard setStep={setStep} setPhone={setPhone} />
      )}

      {step === "otp" && (
        <OtpCard phone={phone} />
      )}
    </>
  );
}
