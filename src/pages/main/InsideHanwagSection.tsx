import SectionTitle from './SectionTitle';
import CateVod from './CateVod';
import CategoryCollection from "./CategoryCollection";
import type { CategoryItem } from "./CategoryCollectionItem";


import knowhowImg1 from "../../assets/sintra-in-portugal-wandern-neu-2-2560x1350.jpg";
import knowhowImg2 from "../../assets/tatra-sherpa-rallye-1.jpg";
import knowhowImg3 from "../../assets/fishermanstrail-start-porto-covo.jpg";

const DUMMY_ITEMS: CategoryItem[] = [
    {
        id: 1,
        image: knowhowImg1,
        title: "SCHUHE RICHTIG SCHNÜREN",
        excerpt:
            "Die richtige Schnürung kann den Tragekomfort Deiner Wanderschuhe entscheidend verbessern. Wir zeigen Dir, wie's geht.",
        link: "/know-how/shoe-lacing",
    },
    {
        id: 2,
        image: knowhowImg2,
        title: "PFLEGE DEINER WANDERSCHUHE",
        excerpt:
            "Mit der richtigen Pflege halten Deine Schuhe ein Leben lang. Hier findest Du alle Tipps und Tricks.",
        link: "/know-how/shoe-care",
    },
    {
        id: 3,
        image: knowhowImg3,
        title: "NEUBESOHLUNG UND REPARATUR",
        excerpt:
            "Ist die Sohle abgelaufen? Kein Problem! Erfahre alles über unseren Reparaturservice und die Neubesohlung.",
        link: "/know-how/resoling",
    },
];

import knowhowImg0 from '../../assets/banner_image_desktop.jpg';

const InsideHanwagSection = () => {
    const handleMoreClick = () => {
        alert("Know-How 더보기 클릭!");
    };

    return (
        <div className="mainSection">
            <SectionTitle section="insideHanwag" />
            <CateVod
                type="image"
                src={knowhowImg0}
                title="Arbeiten auf der Alm – So wird der Traum wahr!"
                excerpt="Katharina ist Älplerin in der Schweiz. Hier erzählt sie von der Arbeit auf der Alm – und gibt Tipps für Nachahmer."
                link="/know-how"
            />
            <CategoryCollection
                items={DUMMY_ITEMS}
                moreButtonText="WEITERE ARTIKEL"
                onMoreClick={handleMoreClick}
            />
        </div>
    );
};

export default InsideHanwagSection;
