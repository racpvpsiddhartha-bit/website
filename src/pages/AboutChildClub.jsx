import PageHeader from '../components/PageHeader';
import useScrollAnimation from '../hooks/useScrollAnimation';
import './AboutClub.css';

const AboutChildClub = () => {
    const [contentRef, contentVisible] = useScrollAnimation();

    return (
        <div className="about-club">
            <PageHeader
                title="Our Child Club"
                subtitle="Discover the clubs we sponsor and support in their journey of service."
                breadcrumb={['Home', 'About Us', 'Child Club']}
            />

            <section className="club-detail" ref={contentRef}>
                <div className="container">
                    <div className={`club-detail__content ${contentVisible ? 'visible' : ''}`}>
                        <div className="club-detail__info">
                            <span className="club-detail__label">Sponsored Organization</span>
                            <h2 className="club-detail__title">Interact Club of PVPSIT</h2>
                            <div className="club-detail__badge-row">
                                <span className="club-detail__badge">Interact International</span>
                                <span className="club-detail__badge">Youth Service</span>
                            </div>
                            <p className="club-detail__desc">
                                As part of our commitment to nurturing future leaders, we sponsor and mentor the Interact Club
                                at our institution. The Interact Club provides younger students with opportunities to engage
                                in community service and develop leadership skills from an early age.
                            </p>
                            <p className="club-detail__desc">
                                Through regular joint events, mentorship sessions, and collaborative service projects,
                                we help Interact members grow into confident, service-oriented individuals who will carry
                                forward the values of Rotary.
                            </p>

                            <div className="club-detail__highlights">
                                <div className="club-detail__highlight">
                                    <div className="club-detail__highlight-icon">🌱</div>
                                    <div>
                                        <h4>Youth Development</h4>
                                        <p>Empowering young minds through service-learning experiences</p>
                                    </div>
                                </div>
                                <div className="club-detail__highlight">
                                    <div className="club-detail__highlight-icon">📚</div>
                                    <div>
                                        <h4>Educational Support</h4>
                                        <p>Tutoring programs and scholarship assistance for deserving students</p>
                                    </div>
                                </div>
                                <div className="club-detail__highlight">
                                    <div className="club-detail__highlight-icon">🎯</div>
                                    <div>
                                        <h4>Joint Projects</h4>
                                        <p>Collaborative initiatives that bridge generational service gaps</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="club-detail__visual">
                            <div className="club-detail__card-visual club-detail__card-visual--child">
                                <div className="club-detail__icon-large">🌟</div>
                                <h3>Interact Club of PVPSIT</h3>
                                <p>Youth Service • Community Impact</p>
                                <div className="club-detail__motto">"Building Future Leaders"</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutChildClub;
