import PageHeader from '../components/PageHeader';
import useScrollAnimation from '../hooks/useScrollAnimation';
import './AboutHistory.css';

const milestones = [
    { year: '2010', title: 'Club Inauguration', desc: 'The Rotaract Club of PVP Siddhartha Institute of Technology was officially inaugurated under Rotary International District 3020, marking the beginning of a new era of youth service.' },
    { year: '2012', title: 'First Major Service Project', desc: 'Successfully organized our first large-scale community service project — a health awareness camp benefiting over 500 people from nearby communities.' },
    { year: '2014', title: 'District Recognition', desc: 'Received the District Award for Best Community Service Project, establishing our club as one of the most active in the district.' },
    { year: '2016', title: 'International Collaboration', desc: 'Initiated our first international collaboration with Rotaract clubs from other countries, broadening our global perspective and impact.' },
    { year: '2018', title: 'Membership Milestone', desc: 'Club membership surpassed 150 active members, making us one of the largest institution-based Rotaract clubs in the district.' },
    { year: '2020', title: 'Digital Transformation', desc: 'Successfully adapted to virtual events and online community service initiatives during the pandemic, maintaining our commitment to service.' },
    { year: '2022', title: 'Sustainability Drive', desc: 'Launched the Green Campus Initiative, planting over 1000 trees and implementing waste management programs across the campus.' },
    { year: '2024', title: 'Award of Excellence', desc: 'Recognized with the Presidential Citation for outstanding service and leadership development programs.' },
];

const AboutHistory = () => {
    const [timelineRef, timelineVisible] = useScrollAnimation(0.05);

    return (
        <div className="about-history">
            <PageHeader
                title="History of Our Club"
                subtitle="A journey of service, leadership, and community impact spanning over a decade."
                breadcrumb={['Home', 'About Us', 'History']}
            />

            <section className="history-section" ref={timelineRef}>
                <div className="container">
                    <span className="history-section__label">Our Journey</span>
                    <h2 className="section-title">Milestones & Achievements</h2>
                    <p className="section-subtitle">
                        From our humble beginnings to becoming a beacon of youth service — explore our story.
                    </p>

                    <div className={`timeline ${timelineVisible ? 'visible' : ''}`}>
                        <div className="timeline__line"></div>
                        {milestones.map((milestone, i) => (
                            <div
                                key={i}
                                className={`timeline__item ${i % 2 === 0 ? 'timeline__item--left' : 'timeline__item--right'}`}
                                style={{ animationDelay: `${i * 0.15}s` }}
                            >
                                <div className="timeline__dot">
                                    <div className="timeline__dot-inner"></div>
                                </div>
                                <div className="timeline__card">
                                    <span className="timeline__year">{milestone.year}</span>
                                    <h3 className="timeline__title">{milestone.title}</h3>
                                    <p className="timeline__desc">{milestone.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutHistory;
