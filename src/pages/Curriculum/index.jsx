import { useEffectElement } from '../../hooks/useEffectElement';
import { curriculum } from '../../data/curriculum';

import './Curriculum.css';

export function Curriculum() {
    const { node } = useEffectElement({ styles: 'Curriculum-container effect' });

    return (
        <section className="Curriculum" aria-labelledby="curriculum-title">
            <h2 id="curriculum-title">Curriculum</h2>
            <div ref={node} className="Curriculum-container">
                {curriculum.map(entry => (
                    <article className="Curriculum-card" key={entry.id} aria-labelledby={`${entry.id}-title`}>
                        <div className="Curriculum-details">
                            <div>
                                <h3 id={`${entry.id}-title`}>{entry.company}</h3>
                                <p>{entry.role}</p>
                            </div>
                            <div className="Curriculum-metadata">
                                <p className="Curriculum-dates">{entry.dates}</p>
                                <p>{entry.employment}</p>
                            </div>
                        </div>
                        <p className="Curriculum-description">{entry.description}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}
