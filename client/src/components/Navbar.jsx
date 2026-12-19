
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const token = sessionStorage.getItem("adminToken");

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="site-header">
            <nav className="navbar">

                <Link to="/" className="logo" onClick={closeMenu}>
                    PIZZA<span> HOUSE</span>
                    <small>ARTISAN PIZZERIA</small>
                </Link>

                <button
                    className="mobile-menu-button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? "✕" : "☰"}
                </button>

                <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>

                    <NavLink to="/" end onClick={closeMenu}>
                        Home
                    </NavLink>

                    <NavLink to="/menu" onClick={closeMenu}>
                        Our Menu
                    </NavLink>

                    <NavLink to="/about" onClick={closeMenu}>
                        Our Story
                    </NavLink>

                    <NavLink to="/contact" onClick={closeMenu}>
                        Contact
                    </NavLink>

                    <Link
                        to={token ? "/admin" : "/admin-login"}
                        className="mobile-admin-link"
                        onClick={closeMenu}
                    >
                        {token ? "Admin Dashboard" : "Admin Login"}
                    </Link>
                </div>

                <Link
                    to={token ? "/admin" : "/admin-login"}
                    className="nav-button desktop-admin-button"
                >
                    {token ? "DASHBOARD" : "ADMIN LOGIN"}
                </Link>

            </nav>
        </header>
    );
}

export default Navbar;
