import './PageHeader.css';

const PageHeader = ({ title, subtitle, breadcrumb }) => {
    return (
        <section className="page-header">
            <div className="page-header__bg">
                <div className="page-header__particles">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="page-header__particle" style={{
                            left: `${15 + i * 15}%`,
                            animationDelay: `${i * 0.4}s`,
                            width: `${6 + i * 2}px`,
                            height: `${6 + i * 2}px`,
                        }} />
                    ))}
                </div>
            </div>
            <div className="container page-header__content">
                {breadcrumb && (
                    <div className="page-header__breadcrumb">
                        {breadcrumb.map((item, i) => (
                            <span key={i}>
                                {i > 0 && <span className="page-header__breadcrumb-sep">›</span>}
                                <span className={i === breadcrumb.length - 1 ? 'active' : ''}>{item}</span>
                            </span>
                        ))}
                    </div>
                )}
                <h1 className="page-header__title">{title}</h1>
                {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
            </div>
        </section>
    );
};

export default PageHeader;
