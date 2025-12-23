import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/landPage";
import AuthPage from "./pages/authPage";
import ChatPage from "./pages/chatpage"


export default function App() {
return (
<BrowserRouter>
<Routes>
<Route path="/" element={<LandingPage />} />
<Route path="/auth" element={<AuthPage />} />
<Route path="/chat" element={<ChatPage />} />
</Routes>
</BrowserRouter>
);
}