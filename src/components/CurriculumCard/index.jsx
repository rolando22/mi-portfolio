import './CurriculumCard.css';

// eslint-disable-next-line react/prop-types
export function CurriculumCard({ id, company, role, dates, employment, description }) {
    return (
        <article className="Curriculum-card" aria-labelledby={`${id}-title`}>
            <div className="Curriculum-details">
                <div>
                    <h3 id={`${id}-title`}>{company}</h3>
                    <p>{role}</p>
                </div>
                <div className="Curriculum-metadata">
                    <p className="Curriculum-dates">{dates}</p>
                    <p>{employment}</p>
                </div>
            </div>
            <p className="Curriculum-description">{description}</p>
        </article>
    );
}
