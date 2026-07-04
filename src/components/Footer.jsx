import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer__wave">
                <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
                    <path d="M0,60 C360,120 720,0 1080,60 C1260,90 1380,80 1440,60 L1440,120 L0,120 Z" fill="var(--bg-dark-2)" />
                </svg>
            </div>
            <div className="footer__content">
                <div className="container">
                    <div className="footer__grid">
                        <div className="footer__brand">
                            <div className="footer__logo">
                                <img src="/club-logo.png" alt="RAC PVPSIT" />
                                <div>
                                    <h3>RAC PVPSIT</h3>
                                    <p>Rotaract Club of PVP Siddhartha<br />Institute of Technology</p>
                                </div>
                            </div>
                            <p className="footer__desc">
                                Creating a positive impact through community service, professional development,
                                and fostering leadership among young professionals. Fellowship through service.
                            </p>
                            <div className="footer__socials">
                                <a href="#" aria-label="Instagram" className="footer__social-link" id="footer-instagram">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" /></svg>
                                </a>
                                <a href="#" aria-label="LinkedIn" className="footer__social-link" id="footer-linkedin">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                                </a>
                                <a href="#" aria-label="Facebook" className="footer__social-link" id="footer-facebook">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                                </a>
                                <a href="#" aria-label="Email" className="footer__social-link" id="footer-email">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                                </a>
                            </div>
                        </div>

                        <div className="footer__links-col">
                            <h4>Quick Links</h4>
                            <ul>
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="/about/board">Board of Directors</Link></li>
                                <li><Link to="/about/history">Our History</Link></li>
                                <li><Link to="/events/upcoming">Upcoming Events</Link></li>
                                <li><Link to="/donate">Donate</Link></li>
                            </ul>
                        </div>

                        <div className="footer__links-col">
                            <h4>About</h4>
                            <ul>
                                <li><Link to="/about/parent-club">Parent Club</Link></li>
                                <li><Link to="/about/child-club">Child Club</Link></li>
                                <li><Link to="/events/past">Past Events</Link></li>
                            </ul>
                        </div>

                        <div className="footer__links-col">
                            <h4>Contact</h4>
                            <ul>
                                <li>
                                    <span className="footer__contact-item">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                                        PVP Siddhartha Institute of Technology, Vijayawada
                                    </span>
                                </li>
                                <li>
                                    <span className="footer__contact-item">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><path d="M4 4h16c1.1 0 2 .9 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                                        racpvpsit@gmail.com
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="footer__bottom">
                        <div className="footer__divider"></div>
                        <div className="footer__bottom-content">
                            <p>&copy; {new Date().getFullYear()} Rotaract Club of PVP Siddhartha Institute of Technology. All rights reserved.</p>
                            <p className="footer__motto">Fellowship through service</p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
