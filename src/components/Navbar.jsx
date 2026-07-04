import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const location = useLocation();
    const navRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setMobileOpen(false);
        setActiveDropdown(null);
    }, [location]);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (navRef.current && !navRef.current.contains(e.target)) {
                setActiveDropdown(null);
                setMobileOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const toggleDropdown = (name) => {
        setActiveDropdown(activeDropdown === name ? null : name);
    };

    const aboutItems = [
        { label: 'Board of Directors', path: '/about/board' },
        { label: 'History of Our Club', path: '/about/history' },
        { label: 'Our Parent Club', path: '/about/parent-club' },
        { label: 'Our Child Club', path: '/about/child-club' },
    ];

    const eventItems = [
        { label: 'Upcoming Events', path: '/events/upcoming' },
        { label: 'Past Events', path: '/events/past' },
    ];

    return (
        <nav ref={navRef} className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
            <div className="navbar__inner">
                <Link to="/" className="navbar__logo" id="nav-logo">
                    <img src="/club-logo.png" alt="RAC PVPSIT Logo" />
                    <div className="navbar__logo-text">
                        <span className="navbar__logo-title">RAC PVPSIT</span>
                        <span className="navbar__logo-sub">Rotaract Club</span>
                    </div>
                </Link>

                <button
                    className={`navbar__hamburger ${mobileOpen ? 'active' : ''}`}
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle Navigation"
                    id="nav-hamburger"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <ul className={`navbar__menu ${mobileOpen ? 'navbar__menu--open' : ''}`}>
                    <li className="navbar__item">
                        <Link
                            to="/"
                            className={`navbar__link ${location.pathname === '/' ? 'navbar__link--active' : ''}`}
                            id="nav-home"
                        >
                            Home
                        </Link>
                    </li>

                    <li
                        className={`navbar__item navbar__item--dropdown ${activeDropdown === 'about' ? 'open' : ''}`}
                        onMouseEnter={() => window.innerWidth > 768 && setActiveDropdown('about')}
                        onMouseLeave={() => window.innerWidth > 768 && setActiveDropdown(null)}
                    >
                        <button
                            className={`navbar__link navbar__link--dropdown ${location.pathname.startsWith('/about') ? 'navbar__link--active' : ''}`}
                            onClick={() => toggleDropdown('about')}
                            id="nav-about"
                        >
                            About Us
                            <svg className="navbar__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="6 9 12 15 18 9" />
                            </svg>
                        </button>
                        <ul className="navbar__dropdown">
                            {aboutItems.map((item) => (
                                <li key={item.path}>
                                    <Link
                                        to={item.path}
                                        className={`navbar__dropdown-link ${location.pathname === item.path ? 'navbar__dropdown-link--active' : ''}`}
                                        id={`nav-${item.path.replace(/\//g, '-').slice(1)}`}
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </li>

                    <li
                        className={`navbar__item navbar__item--dropdown ${activeDropdown === 'events' ? 'open' : ''}`}
                        onMouseEnter={() => window.innerWidth > 768 && setActiveDropdown('events')}
                        onMouseLeave={() => window.innerWidth > 768 && setActiveDropdown(null)}
                    >
                        <button
                            className={`navbar__link navbar__link--dropdown ${location.pathname.startsWith('/events') ? 'navbar__link--active' : ''}`}
                            onClick={() => toggleDropdown('events')}
                            id="nav-events"
                        >
                            Events
                            <svg className="navbar__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="6 9 12 15 18 9" />
                            </svg>
                        </button>
                        <ul className="navbar__dropdown">
                            {eventItems.map((item) => (
                                <li key={item.path}>
                                    <Link
                                        to={item.path}
                                        className={`navbar__dropdown-link ${location.pathname === item.path ? 'navbar__dropdown-link--active' : ''}`}
                                        id={`nav-${item.path.replace(/\//g, '-').slice(1)}`}
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </li>

                    <li className="navbar__item">
                        <Link
                            to="/donate"
                            className="navbar__donate-btn"
                            id="nav-donate"
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                            </svg>
                            Donate
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
