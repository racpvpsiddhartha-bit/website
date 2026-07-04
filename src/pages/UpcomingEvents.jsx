import PageHeader from '../components/PageHeader';
import useScrollAnimation from '../hooks/useScrollAnimation';
import './Events.css';

const upcomingEvents = [
    {
        title: 'Blood Donation Camp 2026',
        date: 'July 20, 2026',
        time: '9:00 AM - 4:00 PM',
        venue: 'PVPSIT Main Auditorium',
        category: 'Community Service',
        desc: 'Annual blood donation drive in collaboration with the Red Cross Society. Join us in saving lives by donating blood. Free health check-ups and refreshments for all donors.',
        icon: '🩸',
        status: 'Registration Open',
    },
    {
        title: 'Leadership Summit 2026',
        date: 'August 15, 2026',
        time: '10:00 AM - 5:00 PM',
        venue: 'PVPSIT Seminar Hall',
        category: 'Professional Development',
        desc: 'A transformative one-day summit featuring industry leaders, interactive workshops, and networking sessions. Learn the art of leadership from the best in the field.',
        icon: '🎯',
        status: 'Coming Soon',
    },
    {
        title: 'Green Campus Initiative',
        date: 'September 5, 2026',
        time: '7:00 AM - 12:00 PM',
        venue: 'PVPSIT Campus',
        category: 'Environment',
        desc: 'Join us for a massive tree plantation drive and sustainability workshop. Together, we can make our campus greener and contribute to a healthier planet.',
        icon: '🌱',
        status: 'Coming Soon',
    },
    {
        title: 'Rotaract Installation Ceremony',
        date: 'October 2026',
        time: 'TBA',
        venue: 'PVPSIT Auditorium',
        category: 'Club Event',
        desc: 'The grand installation ceremony for the new board of directors for the Rotaract year 2026-2027. A celebration of leadership transition and new beginnings.',
        icon: '🎉',
        status: 'Planning',
    },
];

const UpcomingEvents = () => {
    const [gridRef, gridVisible] = useScrollAnimation(0.05);

    return (
        <div className="events-page">
            <PageHeader
                title="Upcoming Events"
                subtitle="Stay updated with our upcoming initiatives, drives, and programs."
                breadcrumb={['Home', 'Events', 'Upcoming']}
            />

            <section className="events-section" ref={gridRef}>
                <div className="container">
                    <div className={`events-list ${gridVisible ? 'visible' : ''}`}>
                        {upcomingEvents.map((event, i) => (
                            <div key={i} className="event-detail-card" style={{ animationDelay: `${i * 0.12}s` }}>
                                <div className="event-detail-card__left">
                                    <div className="event-detail-card__icon">{event.icon}</div>
                                    <span className={`event-detail-card__status event-detail-card__status--${event.status.toLowerCase().replace(' ', '-')}`}>
                                        {event.status}
                                    </span>
                                </div>
                                <div className="event-detail-card__content">
                                    <span className="event-detail-card__category">{event.category}</span>
                                    <h3 className="event-detail-card__title">{event.title}</h3>
                                    <div className="event-detail-card__meta">
                                        <span>
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
                                            {event.date}
                                        </span>
                                        <span>
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                                            {event.time}
                                        </span>
                                        <span>
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                                            {event.venue}
                                        </span>
                                    </div>
                                    <p className="event-detail-card__desc">{event.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default UpcomingEvents;
