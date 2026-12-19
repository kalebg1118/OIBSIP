
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from "./pages/About";
import Contact from "./pages/Contact";

import Admin from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";

import "./App.css";

// Protect the admin dashboard
function ProtectedAdmin() {
    const navigate = useNavigate();
    const token = sessionStorage.getItem("adminToken");

    const handleLogout = () => {
        sessionStorage.removeItem("adminToken");
        navigate("/admin-login", { replace: true });
    };

    return token ? (
        <Admin onLogout={handleLogout} />
    ) : (
        <Navigate to="/admin-login" replace />
    );
}

// Admin login wrapper
function AdminLoginPage() {
    return (
        <AdminLogin
            onLogin={() => {
                window.location.href = "/admin";
            }}
        />
    );
}

function App() {
    return (
        <BrowserRouter>
            <div className="app">
                <Navbar />

                <Routes>
                    <Route path="/" element={<Home />} />

                    <Route path="/menu" element={<Menu />} />

                    <Route path="/about" element={<About />} />

                    <Route path="/contact" element={<Contact />} />

                    <Route
                        path="/admin-login"
                        element={<AdminLoginPage />}
                    />

                    <Route
                        path="/admin"
                        element={<ProtectedAdmin />}
                    />

                    <Route
                        path="*"
                        element={<Navigate to="/" replace />}
                    />
                </Routes>

                <footer className="site-footer">
                    <h2>PIZZA<span> HOUSE</span></h2>
                    <p>Fresh pizza. Wonderful moments.</p>
                    <p>© 2026 Pizza House. All rights reserved.</p>
                </footer>
            </div>
        </BrowserRouter>
    );
}

export default App;
