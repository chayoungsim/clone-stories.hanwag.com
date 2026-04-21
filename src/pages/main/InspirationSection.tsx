import CategoryCollection from "./CategoryCollection";
import SectionTitle from "./SectionTitle";
import CateVod from "./CateVod";
import type { CategoryItem } from "./CategoryCollectionItem";

import img1 from "../../assets/fishermanstrail-start-porto-covo.jpg";
import img2 from "../../assets/tatra-sherpa-rallye-1.jpg";
import img3 from "../../assets/sintra-in-portugal-wandern-neu-2-2560x1350.jpg";

const DUMMY_ITEMS: CategoryItem[] = [
    {
        id: 1,
        image: img1,
        title: "BUSHCRAFT FÜR EINSTEIGER – DER GROSSE GUIDE",
        excerpt:
            "Das Thema Bushcraft hat Deine Neugierde geweckt? Unser Experte erklärt die Begriffe und gibt Tipps für Anfänger.",
        link: "/",
    },
    {
        id: 2,
        image: img2,
        title: "FOTOGRAFIEREN LERNEN MIT DEM PROFI",
        excerpt:
            "Roman Königshofer ist Outdoor-Fotograf. Hier gibt er Fotografier-Tipps für Anfänger und Fortgeschrittene.",
        link: "/",
    },
    {
        id: 3,
        image: img3,
        title: "MEGACITY MIT VIEL NATUR – WANDERN IN HONGKONG",
        excerpt:
            "Das Thema Bushcraft hat Deine Neugierde geweckt? Unser Experte erklärt die Begriffe und gibt Tipps für Anfänger.",
        link: "/",
    },
];

const InspirationSection = () => {
    const handleMoreClick = () => {
        alert("더보기 버튼 클릭!");
    };
    return (
        <div className="mainSection">
            <SectionTitle section="inspiration" />
            <CateVod
                type="video"
                src="https://stories.hanwag.com/wp-content/uploads/2024/04/Hanwag_Katharina_HeroFilm_loop.mp4"
                title="Arbeiten auf der Alm – So wird der Traum wahr!"
                excerpt="Katharina ist Älplerin in der Schweiz. Hier erzählt sie von der Arbeit auf der Alm – und gibt Tipps für Nachahmer."
                link="/inspiration"
            />
            <CategoryCollection
                items={DUMMY_ITEMS}
                moreButtonText="WEITERE ARTIKEL"
                onMoreClick={handleMoreClick}
            />
        </div>
    );
};

export default InspirationSection;
