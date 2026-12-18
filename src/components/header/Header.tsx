import { useState } from 'react';
import './Header.css';
import logo from '../../assets/MedRx Heartbeat Swoosh-Logo.png';

const NAV_ITEMS = [
    { label: 'Home', href: '/' },
    { label: 'Doctors', href: '/doctors' },
    { label: 'Hospitals', href: '/hospitals' },
    { label: 'Pharmacy', href: '/pharmacy' },
    { label: 'Diagnostics', href: '/diagnostics' },
    { label: 'Medical Tourism', href: '/medical-tourism' },
    { label: 'More', href: '#', hasDropdown: true },
];

export default function Header() {
    const [active, setActive] = useState('Home');
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="site-header">
            <div className="site-header__inner">

                {/* Logo */}
                <a href="/" className="site-header__brand">
                    <img src={logo} alt="MedRx" className="site-header__logo" />
                    <span className="site-header__divider" />
                    <span className="site-header__tagline">
                        Global Healthcare <br /> Platform
                    </span>
                </a>

                {/* Menu + Buttons */}
                <nav className={`site-header__nav ${menuOpen ? 'is-open' : ''}`}>
                    <ul className="site-header__menu">
                        {NAV_ITEMS.map((item) => (
                            <li key={item.label}>
                                <a
                                    href={item.href}
                                    className={`site-header__link ${active === item.label ? 'is-active' : ''}`}
                                    onClick={() => {
                                        if (!item.hasDropdown) setActive(item.label);
                                        setMenuOpen(false);
                                    }}
                                >
                                    {item.label}
                                    {item.hasDropdown && <i className="bi bi-chevron-down" />}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="site-header__actions">
                        <button type="button" className="btn btn-light">
                            <i className="bi bi-person" />
                            Login
                        </button>
                        <button type="button" className="btn btn-primary">
                            Book Consultation
                        </button>
                    </div>
                </nav>

                {/* Mobile menu button */}
                <button
                    type="button"
                    className="btn btn-light btn-icon site-header__toggle"
                    aria-label="Toggle menu"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <i className={`bi ${menuOpen ? 'bi-close' : 'bi-list-ul'}`} />
                </button>

            </div>
        </header>
    );
}