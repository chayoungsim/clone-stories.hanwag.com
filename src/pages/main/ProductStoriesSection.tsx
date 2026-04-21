import SectionTitle from './SectionTitle';

import CategoryProduct from "./CategoryProduct";
import type { ProductItem } from "./ProductItem";


import img1 from "../../assets/trekkingschuh-hanwag-tatra-1-n-375x450.jpg";
import img2 from "../../assets/zustieggschuh-hanwag-makra-pro-low-gtx-375x450.jpg";
import img3 from "../../assets/trekkingschuh-hanwag-makra-trek-1-375x450.jpg";
import img4 from "../../assets/alpinstiefel-hanwag-makra-pro-1-375x450.jpg";

const DUMMY_ITEMS: ProductItem[] = [
    {
        id: 1,
        image: img1,
        title: "HANWAG Tatra II – Komfortabler Trekkingstiefel",
        link: "/",
    },
    {
        id: 2,
        image: img2,
        title: "HANWAG Makra Pro Low GTX – idealer Zustiegsschuh ",
        link: "/",
    },
    {
        id: 3,
        image: img3,
        title: "HANWAG Makra Trek GTX – Bergstiefel mit Komfort",
        link: "/",
    },
    {
        id: 4,
        image: img4,
        title: "HANWAG Makra Pro GTX – technischer Bergstiefel",
        link: "/",
    },
];

const ProductStoriesSection = () => {
    const handleMoreClick = () => {
        alert("Sole People 더보기 클릭!");
    };
    return (
        <div className="mainSection">
            <SectionTitle section="productStories" />
            <CategoryProduct
                items={DUMMY_ITEMS}
                moreButtonText="WEITERE ARTIKEL"
                onMoreClick={handleMoreClick}
            />
        </div>
    );
};

export default ProductStoriesSection;
