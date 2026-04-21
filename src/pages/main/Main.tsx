import React from "react";
import VisualSlide from "./VisualSlide";

import visual1 from "../../assets/lowcut-wanderschuhe-05-2560x1350.jpg";
import visual1m from "../../assets/lowcut-wanderschuhe-05-375x512.jpg";
import visual2 from "../../assets/fishermanstrail-start-porto-covo.jpg";
import visual2m from "../../assets/fishermanstrail-start-porto-covo-750x1024.jpg";
import visual3 from "../../assets/sintra-in-portugal-wandern-neu-2-2560x1350.jpg";
import visual3m from "../../assets/sintra-strand-wandern-548x771.jpg";
import InspirationSection from "./InspirationSection";
import KnowHowSection from "./KnowHowSection";
import SolePeopleSection from "./SolePeopleSection";
import InsideHanwagSection from "./InsideHanwagSection";
import ProductStoriesSection from "./ProductStoriesSection";


// 2. MainVisual에 전달할 props 데이터 구조를 정의합니다.
const slides = [
    {
        id: 1,
        type: "image" as const,
        src: visual1,
        srcset : visual1m,
        alt: "포르투 코보 해안가를 걷는 두 명의 여행자",
        title : "3 Tage Zelt-Trekking mit Wildcampen in der Schweiz"
    },
    {   id: 2, 
        type: "image" as const, 
        src: visual2, 
        srcset : visual2m,
        //poster: visual2,
        title : "Leichtfüßig oder leichtsinnig? So gut sind Low-Cut-Wanderschuhe"
    },
    {
        id: 3,
        type: "image" as const,
        src: visual3,
        srcset : visual3m,
        alt: "포르투 코보 해안가를 걷는 두 명의 여행자",
        title: "Sintra: Schlösser, Strände und 3 Traumtouren"
    },
];

const Main: React.FC = () => {
    return (
        <main style={{ height: "300vh" }}>
            <VisualSlide slides={slides} />
            <InspirationSection />
            <KnowHowSection />
            <SolePeopleSection />
            <InsideHanwagSection />
            <ProductStoriesSection />
        </main>
    );
};

export default Main;
