import { CurriculumList } from '../../components';
import { curriculum } from '../../data/curriculum';

import './Curriculum.css';

export function Curriculum() {
    return (
        <section className="Curriculum" aria-labelledby="curriculum-title">
            <h2 id="curriculum-title">Curriculum</h2>
            <CurriculumList curriculum={curriculum} />
        </section>
    );
}
