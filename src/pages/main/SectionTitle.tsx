import { SECTION_CONFIG } from './sectionConfig';
import type { SectionKey } from './sectionConfig';

type Props = {
    section: SectionKey;
};

const SectionTitle = ({ section }: Props) => {
    const { title, icon } = SECTION_CONFIG[section];

    return (
        <div className="section__title">
            {icon && <span>{icon}</span>}
            <h3>{title}</h3>
        </div>
    );
};

export default SectionTitle;
