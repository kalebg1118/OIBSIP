
import React, { useState } from "react";
import { adminLogin } from "../api/pizzaApi";

function AdminLogin({ onLogin }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await adminLogin({
                username,
                password
            });

            if (!response.token) {
                throw new Error("Authentication token was not received.");
            }

            sessionStorage.setItem("adminToken", response.token);
            onLogin();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-login-container">

            <div className="admin-login-card">

                <div className="admin-login-brand">
                    <div className="admin-brand-icon"></div>

                    <h1>
                        PIZZA<span> HOUSE</span>
                    </h1>

                    <p>ADMINISTRATION PORTAL</p>
                </div>

                <div className="admin-login-divider">
                    <span></span>
                    <span>SECURE ACCESS</span>
                    <span></span>
                </div>

                <div className="admin-login-heading">
                    <p className="gold-text">WELCOME BACK</p>
                    <h2>Admin Sign In</h2>
                    <p>
                        Sign in to access your dashboard
                        and manage customer orders.
                    </p>
                </div>

                {error && (
                    <div className="login-error">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin}>

                    <label htmlFor="admin-username">
                        ADMIN USERNAME
                    </label>

                    <input
                        id="admin-username"
                        type="text"
                        placeholder="Enter your username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        autoComplete="username"
                        required
                    />

                    <label htmlFor="admin-password">
                        PASSWORD
                    </label>

                    <div className="password-wrapper">
                        <input
                            id="admin-password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="current-password"
                            required
                        />

                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? "HIDE" : "SHOW"}
                        </button>
                    </div>

                    <button
                        type="submit"
                        className="admin-signin-button"
                        disabled={loading}
                    >
                        {loading ? "SIGNING IN..." : "SIGN IN TO DASHBOARD"}
                    </button>

                </form>

                <div className="admin-login-footer">
                    <span>✦</span>
                    AUTHORIZED ADMINISTRATORS ONLY
                    <span>✦</span>
                </div>

            </div>
        </div>
    );
}

export default AdminLogin;
