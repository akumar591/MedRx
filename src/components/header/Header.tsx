import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import "./Header.css";
import logo from "../../assets/MedRx Heartbeat Swoosh-Logo.png";

type NavItem = {
    label: string;
    href: string;
    icon?: string;
    isHome?: boolean;
    hasDropdown?: boolean;
};

const NAV_ITEMS: NavItem[] = [
    { label: "Home", href: "/home", isHome: true },
    { label: "Doctors", href: "/doctors", icon: "bi-person" },
    { label: "Hospitals", href: "/hospitals", icon: "bi-building" },
    { label: "Pharmacy", href: "/pharmacy", icon: "bi-capsule-pill" },
    { label: "Diagnostics", href: "/diagnostics", icon: "bi-clipboard" },
    { label: "Medical Tourism", href: "/medical-tourism", icon: "bi-globe" },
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
            if (window.innerWidth > 1280) {
                setMenuOpen(false);
            }
        };

        window.addEventListener("resize", onResize);

        return () => window.removeEventListener("resize", onResize);
    }, []);

    return (
        <header className="site-header">
            <div className="site-header__inner">
                {/* Left rounded pill: Brand + Primary Nav */}
                <div className="site-header__pill">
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

                    <nav
                        id="site-nav"
                        className={`site-header__nav ${menuOpen ? "is-open" : ""}`}
                        aria-label="Main"
                    >
                        <ul className="site-header__menu">
                            {NAV_ITEMS.map((item) => {
                                const isActive =
                                    location.pathname === item.href ||
                                    (location.pathname === "/" && item.href === "/home");

                                return (
                                    <li key={item.label}>
                                        <Link
                                            to={item.hasDropdown ? "#" : item.href}
                                            className={`site-header__link ${isActive ? "is-active" : ""}`}
                                            onClick={(e) => {
                                                if (item.hasDropdown) {
                                                    e.preventDefault();
                                                    return;
                                                }
                                                setMenuOpen(false);
                                            }}
                                        >
                                            {item.isHome && (
                                                <svg
                                                    className="site-header__svg-icon"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.9"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    aria-hidden="true"
                                                >
                                                    <path d="M3 10.5 12 3l9 7.5" />
                                                    <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
                                                </svg>
                                            )}

                                            {item.icon && (
                                                <i
                                                    className={`bi ${item.icon} site-header__nav-icon`}
                                                    aria-hidden="true"
                                                />
                                            )}

                                            <span>{item.label}</span>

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

                        {/* Mobile / Tablet drawer actions */}
                        <div className="site-header__drawer-actions">
                            <button type="button" className="btn btn-light">
                                <i className="bi bi-person" aria-hidden="true" />
                                Login
                            </button>

                            <Link
                                to="/doctors"
                                className="btn btn-primary"
                                onClick={() => setMenuOpen(false)}
                            >
                                Book Consultation
                                <i className="bi bi-arrow-right" aria-hidden="true" />
                            </Link>
                        </div>
                    </nav>
                </div>

                {/* Right desktop actions */}
                <div className="site-header__actions">
                    <button
                        type="button"
                        className="btn btn-light btn-icon site-header__bell"
                        aria-label="Notifications"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            width="18"
                            height="18"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                        </svg>
                        <span className="site-header__badge" aria-hidden="true" />
                    </button>

                    <button type="button" className="btn btn-light site-header__login">
                        <i className="bi bi-person" aria-hidden="true" />
                        Login
                    </button>

                    <Link to="/doctors" className="btn btn-primary site-header__book">
                        Book Consultation
                        <i className="bi bi-arrow-right" aria-hidden="true" />
                    </Link>
                </div>

                {/* Mobile / Tablet Menu Toggle */}
                <button
                    type="button"
                    className="btn btn-light btn-icon site-header__toggle"
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    aria-controls="site-nav"
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    <i
                        className={`bi ${menuOpen ? "bi-close" : "bi-list"}`}
                        aria-hidden="true"
                    />
                </button>
            </div>
        </header>
    );
}
