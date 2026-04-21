import SectionTitle from "./SectionTitle";
import CategoryCollection from "./CategoryCollection";
import CateVod from "./CateVod";
import type { CategoryItem } from "./CategoryCollectionItem";

// KnowHow 섹션을 위한 새로운 더미 데이터
import knowhowImg0 from "../../assets/lowcut-wanderschuhe-05-2560x1350.jpg";
import knowhowImg1 from "../../assets/sintra-in-portugal-wandern-neu-2-2560x1350.jpg";
import knowhowImg2 from "../../assets/tatra-sherpa-rallye-1.jpg";
import knowhowImg3 from "../../assets/fishermanstrail-start-porto-covo.jpg";

const KNOWHOW_ITEMS: CategoryItem[] = [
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

const KnowHowSection = () => {
    const handleMoreClick = () => {
        alert("Know-How 더보기 클릭!");
    };

    return (
        <div className="mainSection">
            <SectionTitle section="knowHow" />
            <CateVod
                type="image"
                src={knowhowImg0}
                title="Arbeiten auf der Alm – So wird der Traum wahr!"
                excerpt="Katharina ist Älplerin in der Schweiz. Hier erzählt sie von der Arbeit auf der Alm – und gibt Tipps für Nachahmer."
                link="/know-how"
            />
            <CategoryCollection
                items={KNOWHOW_ITEMS}
                moreButtonText="MEHR WISSEN"
                onMoreClick={handleMoreClick}
            />
        </div>
    );
};

export default KnowHowSection;
