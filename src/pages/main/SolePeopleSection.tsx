import SectionTitle from "./SectionTitle";
import CateVod from "./CateVod";
import CategoryProduct from "./CategoryProduct";

import type { ProductItem } from "./ProductItem";
import knowhowImg0 from "../../assets/wolfgang-schreil-erlebniswanderung-web-1440x1050.jpg";

import img1 from "../../assets/bushcraft-with-beard-web-1320x1540-1-375x438.jpg";
import img2 from "../../assets/solepeople_sanna-wandtke-mit-pct-tatra_trekkingschuh-375x563.jpg";
import img3 from "../../assets/lukas-rinnhofer-wanderfuehrer-profilbild-548x639.jpg";

const DUMMY_ITEMS: ProductItem[] = [
    {
        id: 1,
        image: img1,
        title: "BUSHCRAFT FÜR EINSTEIGER – DER GROSSE GUIDE",
        link: "/",
    },
    {
        id: 2,
        image: img2,
        title: "FOTOGRAFIEREN LERNEN MIT DEM PROFI",
        link: "/",
    },
    {
        id: 3,
        image: img3,
        title: "MEGACITY MIT VIEL NATUR – WANDERN IN HONGKONG",
        link: "/",
    },
];

const SolePeopleSection = () => {
    const handleMoreClick = () => {
        alert("Sole People 더보기 클릭!");
    };
    return (
        <div className="mainSection">
            <SectionTitle section="solePeople" />
            <CateVod
                type="image"
                src={knowhowImg0}
                title="Arbeiten auf der Alm – So wird der Traum wahr!"
                excerpt="Katharina ist Älplerin in der Schweiz. Hier erzählt sie von der Arbeit auf der Alm – und gibt Tipps für Nachahmer."
                link="/know-how"
            />
            <CategoryProduct
                items={DUMMY_ITEMS}
                moreButtonText="WEITERE ARTIKEL"
                onMoreClick={handleMoreClick}
            />
        </div>
    );
};

export default SolePeopleSection;
