import { motion } from "framer-motion";


export default function Loader() {
return (
<motion.div
animate={{ rotate: 360 }}
transition={{ repeat: Infinity, duration: 1 }}
style={{
width: 35,
height: 35,
border: "4px solid #ccc",
borderTop: "4px solid #25D366",
borderRadius: "50%",
margin: "20px auto"
}}
/>
);
}