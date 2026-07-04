import PageHeader from '../components/PageHeader';
import useScrollAnimation from '../hooks/useScrollAnimation';
import './AboutBoard.css';

const boardMembers = [
    { name: 'President', designation: 'Club President', image: '👤', quote: 'Leading with purpose, serving with passion.' },
    { name: 'Vice President', designation: 'Vice President', image: '👤', quote: 'Together we create lasting impact.' },
    { name: 'Secretary', designation: 'Club Secretary', image: '👤', quote: 'Organization is the key to great service.' },
    { name: 'Joint Secretary', designation: 'Joint Secretary', image: '👤', quote: 'Every detail matters in service.' },
    { name: 'Treasurer', designation: 'Club Treasurer', image: '👤', quote: 'Managing resources for maximum impact.' },
    { name: 'Sergeant at Arms', designation: 'Sergeant at Arms', image: '👤', quote: 'Discipline drives excellence.' },
    { name: 'Director - Community Service', designation: 'Director', image: '👤', quote: 'Community first, always.' },
    { name: 'Director - Professional Development', designation: 'Director', image: '👤', quote: 'Growing leaders for tomorrow.' },
    { name: 'Director - Public Relations', designation: 'Director', image: '👤', quote: 'Building bridges through communication.' },
];

const AboutBoard = () => {
    const [gridRef, gridVisible] = useScrollAnimation();

    return (
        <div className="about-board">
            <PageHeader
                title="Board of Directors"
                subtitle="Meet the passionate leaders driving our mission of service and excellence."
                breadcrumb={['Home', 'About Us', 'Board of Directors']}
            />

            <section className="board-section" ref={gridRef}>
                <div className="container">
                    <span className="board-section__label">Leadership Team 2025-2026</span>
                    <h2 className="section-title">Our Leaders</h2>
                    <p className="section-subtitle">
                        The dedicated individuals who guide our club towards greater impact and service.
                    </p>

                    <div className={`board-grid ${gridVisible ? 'visible' : ''}`}>
                        {boardMembers.map((member, i) => (
                            <div key={i} className="board-card" style={{ animationDelay: `${i * 0.1}s` }}>
                                <div className="board-card__avatar">
                                    <div className="board-card__avatar-placeholder">{member.image}</div>
                                    <div className="board-card__avatar-ring"></div>
                                </div>
                                <h3 className="board-card__name">{member.name}</h3>
                                <span className="board-card__designation">{member.designation}</span>
                                <p className="board-card__quote">"{member.quote}"</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutBoard;
