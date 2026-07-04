import { Link } from 'react-router-dom';
import useScrollAnimation from '../hooks/useScrollAnimation';
import './Home.css';

const Home = () => {
    const [aboutRef, aboutVisible] = useScrollAnimation();
    const [eventsRef, eventsVisible] = useScrollAnimation();
    const [statsRef, statsVisible] = useScrollAnimation();
    const [ctaRef, ctaVisible] = useScrollAnimation();

    const stats = [
        { number: '100+', label: 'Events Organized In Tenure (25-26)' },
        { number: '550+', label: 'Events Organized Since 2019' },
        { number: '25', label: 'Active Members' },
        { number: '7+', label: 'Years of Service' },

    ];

    const featuredEvents = [
        {
            title: 'Blood Donation Drive',
            date: 'July 2026',
            category: 'Community Service',
            desc: 'Annual blood donation camp organized in collaboration with the Red Cross Society.',
            icon: '🩸',
        },
        {
            title: 'Leadership Summit',
            date: 'August 2026',
            category: 'Professional Development',
            desc: 'A one-day summit featuring industry leaders sharing insights on leadership and innovation.',
            icon: '🎯',
        },
        {
            title: 'Green Campus Initiative',
            date: 'September 2026',
            category: 'Environment',
            desc: 'Tree plantation drive and sustainability workshop for students and faculty.',
            icon: '🌱',
        },
    ];

    return (
        <div className="home">
            {/* ===== HERO SECTION ===== */}
            <section className="hero" id="hero-section">
                <div className="hero__bg">
                    <img src="/hero-bg.png" alt="Rotaract Club members" className="hero__bg-img" />
                    <div className="hero__overlay"></div>
                </div>

                <div className="hero__floating-elements">
                    <div className="hero__float hero__float--1"></div>
                    <div className="hero__float hero__float--2"></div>
                    <div className="hero__float hero__float--3"></div>
                </div>

                <div className="hero__content">
                    <div className="hero__badge">
                        <img src="/club-logo.png" alt="Rotaract Logo" className="hero__badge-logo" />
                    </div>
                    <p className="hero__tagline">Rotary International District 3020</p>
                    <h1 className="hero__title">
                        <span className="hero__title-line">Rotaract Club of</span>
                        <span className="hero__title-highlight">PVP Siddhartha</span>
                        <span className="hero__title-line">Institute of Technology</span>
                    </h1>
                    <p className="hero__subtitle">Fellowship Through Service</p>
                    <div className="hero__actions">
                        <Link to="/about/history" className="hero__btn hero__btn--primary" id="hero-learn-more">
                            Discover Our Story
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </Link>
                        <Link to="/events/upcoming" className="hero__btn hero__btn--secondary" id="hero-events">
                            View Events
                        </Link>
                    </div>
                </div>

                <div className="hero__scroll-indicator">
                    <div className="hero__scroll-mouse">
                        <div className="hero__scroll-dot"></div>
                    </div>
                    <span>Scroll Down</span>
                </div>
            </section>

            {/* ===== STATS SECTION ===== */}
            <section className="stats" ref={statsRef}>
                <div className="container">
                    <div className={`stats__grid ${statsVisible ? 'visible' : ''}`}>
                        {stats.map((stat, i) => (
                            <div key={i} className="stats__card" style={{ animationDelay: `${i * 0.15}s` }}>
                                <span className="stats__number">{stat.number}</span>
                                <span className="stats__label">{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== ABOUT PREVIEW ===== */}
            <section className="about-preview" ref={aboutRef}>
                <div className="container">
                    <div className={`about-preview__content ${aboutVisible ? 'visible' : ''}`}>
                        <div className="about-preview__text">
                            <span className="about-preview__label">Who We Are</span>
                            <h2 className="about-preview__title">Building Tomorrow's Leaders Today</h2>
                            <p className="about-preview__desc">
                                The Rotaract Club of PVP Siddhartha Institute of Technology is a premier youth service organization
                                under Rotary International District 3020. We are dedicated to developing young leaders through
                                community service, professional development, and international understanding.
                            </p>
                            <p className="about-preview__desc">
                                Our club brings together passionate students who believe in making a meaningful difference
                                in the community while building lifelong friendships and leadership skills.
                            </p>
                            <div className="about-preview__features">
                                <div className="about-preview__feature">
                                    <div className="about-preview__feature-icon">🤝</div>
                                    <div>
                                        <h4>Community Service</h4>
                                        <p>Organizing impactful service projects throughout the year</p>
                                    </div>
                                </div>
                                <div className="about-preview__feature">
                                    <div className="about-preview__feature-icon">🌟</div>
                                    <div>
                                        <h4>Leadership Development</h4>
                                        <p>Nurturing the next generation of compassionate leaders</p>
                                    </div>
                                </div>
                                <div className="about-preview__feature">
                                    <div className="about-preview__feature-icon">🌍</div>
                                    <div>
                                        <h4>Global Network</h4>
                                        <p>Connected with Rotaract clubs worldwide for greater impact</p>
                                    </div>
                                </div>
                            </div>
                            <Link to="/about/history" className="about-preview__btn" id="about-read-more">
                                Learn More About Us
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </Link>
                        </div>
                        <div className="about-preview__visual">
                            <div className="about-preview__image-frame">
                                <img src="/hero-bg.png" alt="Club Activities" />
                                <div className="about-preview__image-accent"></div>
                            </div>
                            <div className="about-preview__badge">
                                <span className="about-preview__badge-number">7+</span>
                                <span className="about-preview__badge-text">Years of<br />Excellence</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== EVENTS PREVIEW ===== */}
            <section className="events-preview" ref={eventsRef}>
                <div className="container">
                    <span className="events-preview__label">What's Happening</span>
                    <h2 className="section-title">Upcoming Events</h2>
                    <p className="section-subtitle">Join us in making a difference through our upcoming initiatives and programs.</p>
                    <div className={`events-preview__grid ${eventsVisible ? 'visible' : ''}`}>
                        {featuredEvents.map((event, i) => (
                            <div key={i} className="event-card" style={{ animationDelay: `${i * 0.15}s` }}>
                                <div className="event-card__icon">{event.icon}</div>
                                <span className="event-card__category">{event.category}</span>
                                <h3 className="event-card__title">{event.title}</h3>
                                <p className="event-card__date">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
                                    </svg>
                                    {event.date}
                                </p>
                                <p className="event-card__desc">{event.desc}</p>
                                <Link to="/events/upcoming" className="event-card__link">
                                    Learn More →
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== CTA SECTION ===== */}
            <section className="cta" ref={ctaRef}>
                <div className={`cta__inner ${ctaVisible ? 'visible' : ''}`}>
                    <div className="container">
                        <h2 className="cta__title">Ready to Make a Difference?</h2>
                        <p className="cta__text">
                            Join the Rotaract Club of PVP Siddhartha Institute of Technology and be part of a community
                            that's changing the world, one act of service at a time.
                        </p>
                        <div className="cta__actions">
                            <Link to="/donate" className="cta__btn cta__btn--primary" id="cta-donate">
                                Donate Now
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                </svg>
                            </Link>
                            <Link to="/about/board" className="cta__btn cta__btn--secondary" id="cta-board">
                                Meet Our Team
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
