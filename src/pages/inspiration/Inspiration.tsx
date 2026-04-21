
import ArticleFeatured from "../../components/common/ArticleFeatured"

import visual from "../../assets/hongkong-wandern-1-desktop-2560x1350.jpg"
import visualMo from "../../assets/hongkong-wandern-1-mobile-375x512.jpg"

const Inspiration = () => {
  return (
    <div className="subTopVisual">
        <ArticleFeatured 
          type="image"
          srcSet={visualMo}
          src={visual}
          title="Megacity mit viel Natur – Wandern in Hongkong"
          excerpt="Gleich hinter den Wolkenkratzern beginnt in Hongkong die Natur – mit grünen Hügeln, Sandbuchten und Wanderwegen."
          link="/know-how"
        />
    </div>
  )
}

export default Inspiration