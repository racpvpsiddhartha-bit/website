import PageHeader from '../components/PageHeader';
import useScrollAnimation from '../hooks/useScrollAnimation';
import './AboutClub.css';

const AboutParentClub = () => {
    const [contentRef, contentVisible] = useScrollAnimation();

    return (
        <div className="about-club">
            <PageHeader
                title="Our Parent Club"
                subtitle="Learn about the Rotary Club that sponsors and supports our mission."
                breadcrumb={['Home', 'About Us', 'Parent Club']}
            />

            <section className="club-detail" ref={contentRef}>
                <div className="container">
                    <div className={`club-detail__content ${contentVisible ? 'visible' : ''}`}>
                        <div className="club-detail__info">
                            <span className="club-detail__label">Sponsoring Organization</span>
                            <h2 className="club-detail__title">Rotary Club of Vijayawada</h2>
                            <div className="club-detail__badge-row">
                                <span className="club-detail__badge">Rotary International</span>
                                <span className="club-detail__badge">District 3020</span>
                            </div>
                            <p className="club-detail__desc">
                                The Rotary Club of Vijayawada is our sponsoring Rotary club, providing guidance, mentorship,
                                and support to help us fulfill our mission of service. As one of the most prominent Rotary clubs
                                in the region, they have been instrumental in establishing and nurturing our Rotaract Club.
                            </p>
                            <p className="club-detail__desc">
                                Through their mentorship, we have access to a global network of Rotarians and resources
                                that amplify our ability to serve the community. Their commitment to "Fellowship through service"
                                has been a constant inspiration for our club's activities and values.
                            </p>

                            <div className="club-detail__highlights">
                                <div className="club-detail__highlight">
                                    <div className="club-detail__highlight-icon">🏛️</div>
                                    <div>
                                        <h4>Established Legacy</h4>
                                        <p>Decades of service excellence in the Vijayawada community</p>
                                    </div>
                                </div>
                                <div className="club-detail__highlight">
                                    <div className="club-detail__highlight-icon">🤝</div>
                                    <div>
                                        <h4>Mentorship Program</h4>
                                        <p>Active mentorship for Rotaract members with experienced Rotarians</p>
                                    </div>
                                </div>
                                <div className="club-detail__highlight">
                                    <div className="club-detail__highlight-icon">🌐</div>
                                    <div>
                                        <h4>Global Connection</h4>
                                        <p>Part of Rotary International's worldwide network of 1.4M+ members</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="club-detail__visual">
                            <div className="club-detail__card-visual">
                                <div className="club-detail__icon-large">⚙️</div>
                                <h3>Rotary Club of Vijayawada</h3>
                                <p>District 3020 • Rotary International</p>
                                <div className="club-detail__motto">"Fellowship through service"</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutParentClub;
