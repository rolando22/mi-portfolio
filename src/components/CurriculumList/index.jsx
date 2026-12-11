import { CurriculumCard } from '../../components';
import { useEffectElement } from '../../hooks/useEffectElement';

import './CurriculumList.css';

// eslint-disable-next-line react/prop-types
export function CurriculumList({ curriculum = [] }) {
    const { node } = useEffectElement({ styles: 'Curriculum-container effect' });

    return (
        <div ref={node} className="Curriculum-container">
            {curriculum.map(entry => (
                <CurriculumCard
                    key={entry.id}
                    id={entry.id}
                    company={entry.company}
                    role={entry.role}
                    dates={entry.dates}
                    employment={entry.employment}
                    description={entry.description}
                />
            ))}
        </div>
    );
}
