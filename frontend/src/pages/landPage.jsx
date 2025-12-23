import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import logo from "../assets/Logo.png";


export default function LandingPage() {
const navigate = useNavigate();


return (
<div className="landing">
<motion.img
src={logo}
className="logo"
initial={{ scale: 0 }}
animate={{ scale: 1 }}
transition={{ duration: 0.6 }}
/>


<motion.h1
initial={{ opacity: 0, y: 30 }}
animate={{ opacity: 1, y: 0 }}
>
ChatApp
</motion.h1>


<motion.button
whileHover={{ scale: 1.05 }}
onClick={() => navigate("/auth")}
>
Login / Register
</motion.button>
</div>
);
}