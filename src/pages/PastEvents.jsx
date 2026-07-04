import PageHeader from '../components/PageHeader';
import useScrollAnimation from '../hooks/useScrollAnimation';
import './Events.css';

const pastEvents = [
    {
        title: 'World Rotaract Week Celebration',
        date: 'March 13-19, 2026',
        category: 'Club Event',
        desc: 'A week-long celebration with various activities including community service, professional development sessions, and social events to mark World Rotaract Week.',
        icon: '🌍',
        impact: '500+ participants',
    },
    {
        title: 'Beach Clean-up Drive',
        date: 'February 15, 2026',
        category: 'Environment',
        desc: 'A massive clean-up at the Krishna River bank involving 100+ volunteers who collected over 200 kg of waste, promoting environmental awareness.',
        icon: '🏖️',
        impact: '200 kg waste collected',
    },
    {
        title: 'Career Guidance Workshop',
        date: 'January 20, 2026',
        category: 'Professional Development',
        desc: 'A workshop featuring alumni and industry professionals sharing career paths, interview tips, and industry insights with current students.',
        icon: '💼',
        impact: '300+ students benefited',
    },
    {
        title: 'Diwali with Orphanage',
        date: 'November 10, 2025',
        category: 'Community Service',
        desc: 'Celebrated Diwali with children at a local orphanage, distributing gifts, sweets, and organizing fun activities for the children.',
        icon: '🪔',
        impact: '50 children supported',
    },
    {
        title: 'Installation Ceremony 2025-26',
        date: 'August 25, 2025',
        category: 'Club Event',
        desc: 'The formal installation of the Board of Directors for the Rotaract year 2025-2026, attended by district leaders and parent Rotary members.',
        icon: '🎓',
        impact: '200+ attendees',
    },
    {
        title: 'Polio Awareness Rally',
        date: 'October 24, 2025',
        category: 'Health',
        desc: 'Rally and awareness campaign for polio eradication as part of Rotary International\'s End Polio Now initiative, reaching thousands in the city.',
        icon: '💉',
        impact: '1000+ people reached',
    },
];

const PastEvents = () => {
    const [gridRef, gridVisible] = useScrollAnimation(0.05);

    return (
        <div className="events-page">
            <PageHeader
                title="Past Events"
                subtitle="A look back at the events and initiatives that have shaped our journey."
                breadcrumb={['Home', 'Events', 'Past Events']}
            />

            <section className="events-section" ref={gridRef}>
                <div className="container">
                    <div className={`events-grid ${gridVisible ? 'visible' : ''}`}>
                        {pastEvents.map((event, i) => (
                            <div key={i} className="past-event-card" style={{ animationDelay: `${i * 0.1}s` }}>
                                <div className="past-event-card__header">
                                    <span className="past-event-card__icon">{event.icon}</span>
                                    <span className="past-event-card__category">{event.category}</span>
                                </div>
                                <h3 className="past-event-card__title">{event.title}</h3>
                                <p className="past-event-card__date">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14"><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
                                    {event.date}
                                </p>
                                <p className="past-event-card__desc">{event.desc}</p>
                                <div className="past-event-card__impact">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                                    {event.impact}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PastEvents;
