import ArticleFeatured from "../../components/common/ArticleFeatured"

import visual from "../../assets/sintra-in-portugal-wandern-neu-2-2560x1350.jpg"
import visualMo from "../../assets/sintra-strand-wandern-548x771.jpg"

const KnowHow = () => {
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

export default KnowHow