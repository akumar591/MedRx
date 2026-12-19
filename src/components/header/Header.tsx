
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import "./Header.css";
import logo from "../../assets/MedRx Heartbeat Swoosh-Logo.png";

const NAV_ITEMS = [
    { label: "Home", href: "/home" },
    { label: "Doctors", href: "/doctors" },
    { label: "Hospitals", href: "/hospitals" },
    { label: "Pharmacy", href: "/pharmacy" },
    { label: "Diagnostics", href: "/diagnostics" },
    { label: "Medical Tourism", href: "/medical-tourism" },
    { label: "More", href: "#", hasDropdown: true },
];

export default function Header() {
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        if (!menuOpen) return;

        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setMenuOpen(false);
        };

        window.addEventListener("keydown", onKey);

        return () => window.removeEventListener("keydown", onKey);
    }, [menuOpen]);

    useEffect(() => {
        const onResize = () => {
            if (window.innerWidth > 1300) {
                setMenuOpen(false);
            }
        };

        window.addEventListener("resize", onResize);

        return () => window.removeEventListener("resize", onResize);
    }, []);

    return (
        <header className="site-header">
            <div className="site-header__inner">

                {/* Logo */}
                <Link
                    to="/home"
                    className="site-header__brand"
                    onClick={() => setMenuOpen(false)}
                    aria-label="MedRx Home"
                >
                    <img
                        src={logo}
                        alt="MedRx"
                        className="site-header__logo"
                    />

                    <span className="site-header__divider" />

                    <span className="site-header__tagline">
                        Global Healthcare <br /> Platform
                    </span>
                </Link>

                {/* Navigation */}
                <nav
                    id="site-nav"
                    className={`site-header__nav ${menuOpen ? "is-open" : ""
                        }`}
                    aria-label="Main"
                >
                    <ul className="site-header__menu">

                        {NAV_ITEMS.map((item) => {
                            const isActive = location.pathname === item.href;

                            return (
                                <li key={item.label}>
                                    <Link
                                        to={item.hasDropdown ? "#" : item.href}
                                        className={`site-header__link ${isActive ? "is-active" : ""
                                            }`}
                                        onClick={(e) => {
                                            if (item.hasDropdown) {
                                                e.preventDefault();
                                                return;
                                            }

                                            setMenuOpen(false);
                                        }}
                                    >
                                        {item.label}

                                        {item.hasDropdown && (
                                            <i
                                                className="bi bi-chevron-down"
                                                aria-hidden="true"
                                            />
                                        )}
                                    </Link>
                                </li>
                            );
                        })}

                    </ul>

                    {/* Header Actions */}
                    <div className="site-header__actions">
                        <button
                            type="button"
                            className="btn btn-light"
                        >
                            <i
                                className="bi bi-person"
                                aria-hidden="true"
                            />
                            Login
                        </button>

                        <button
                            type="button"
                            className="btn btn-primary"
                        >
                            Book Consultation
                        </button>
                    </div>
                </nav>

                {/* Mobile Menu */}
                <button
                    type="button"
                    className="btn btn-light btn-icon site-header__toggle"
                    aria-label={
                        menuOpen ? "Close menu" : "Open menu"
                    }
                    aria-expanded={menuOpen}
                    aria-controls="site-nav"
                    onClick={() =>
                        setMenuOpen((open) => !open)
                    }
                >
                    <i
                        className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"
                            }`}
                        aria-hidden="true"
                    />
                </button>

            </div>
        </header>
    );
}
