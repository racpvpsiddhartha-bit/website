import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import useScrollAnimation from '../hooks/useScrollAnimation';
import './Donate.css';

const impactAreas = [
    { icon: '📚', title: 'Education', desc: 'Supporting underprivileged students with books, stationery, and scholarships.' },
    { icon: '🏥', title: 'Health & Hygiene', desc: 'Organizing health camps, blood drives, and hygiene awareness programs.' },
    { icon: '🌳', title: 'Environment', desc: 'Tree plantation drives, clean-up campaigns, and sustainability workshops.' },
    { icon: '🍚', title: 'Hunger Relief', desc: 'Food distribution drives for orphanages, old age homes, and the underprivileged.' },
];

const Donate = () => {
    const [impactRef, impactVisible] = useScrollAnimation();
    const [formRef, formVisible] = useScrollAnimation();

    return (
        <div className="donate-page">
            <PageHeader
                title="Support Our Mission"
                subtitle="Your generous contribution helps us create lasting impact in our community."
                breadcrumb={['Home', 'Donate']}
            />

            {/* Impact Areas */}
            <section className="donate-impact" ref={impactRef}>
                <div className="container">
                    <span className="donate-impact__label">Where Your Donation Goes</span>
                    <h2 className="section-title">Areas of Impact</h2>
                    <p className="section-subtitle">Every contribution, big or small, helps us make a difference in these key areas.</p>

                    <div className={`donate-impact__grid ${impactVisible ? 'visible' : ''}`}>
                        {impactAreas.map((area, i) => (
                            <div key={i} className="impact-card" style={{ animationDelay: `${i * 0.12}s` }}>
                                <div className="impact-card__icon">{area.icon}</div>
                                <h3 className="impact-card__title">{area.title}</h3>
                                <p className="impact-card__desc">{area.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Donation CTA */}
            <section className="donate-cta" ref={formRef}>
                <div className="container">
                    <div className={`donate-cta__inner ${formVisible ? 'visible' : ''}`}>
                        <div className="donate-cta__content">
                            <h2 className="donate-cta__title">Make a Donation</h2>
                            <p className="donate-cta__text">
                                Your support enables us to continue organizing impactful events and service projects.
                                Every contribution — no matter the size — brings us closer to our goal of creating a
                                better community.
                            </p>
                            <div className="donate-cta__amounts">
                                <button className="donate-amount-btn">₹100</button>
                                <button className="donate-amount-btn">₹250</button>
                                <button className="donate-amount-btn">₹500</button>
                                <button className="donate-amount-btn">₹1000</button>
                                <button className="donate-amount-btn donate-amount-btn--custom">Custom</button>
                            </div>
                            <a href="#" className="donate-cta__btn" id="donate-now-btn">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                </svg>
                                Donate Now
                            </a>
                            <p className="donate-cta__note">
                                For details on how to donate, please contact us at <strong>racpvpsit@gmail.com</strong>
                            </p>
                        </div>
                        <div className="donate-cta__visual">
                            <div className="donate-cta__heart">
                                <svg viewBox="0 0 24 24" fill="var(--cranberry)" width="120" height="120">
                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                </svg>
                            </div>
                            <p className="donate-cta__tagline">"The best way to find yourself<br /> is to lose yourself in the<br /> service of others."</p>
                            <span className="donate-cta__author">— Mahatma Gandhi</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Donate;
