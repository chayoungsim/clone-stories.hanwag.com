import ArticleFeatured from "../../components/common/ArticleFeatured"

import visual from "../../assets/Hohe_Tatra_Sherpa_Gallery_Stevo_Backor_1-2560x1920.jpg"
import visualMo from "../../assets/Hohe_Tatra_Sherpa_Gallery_Stevo_Backor_1.jpg"

const SolePeople = () => {
  return (
    <div className="subTopVisual">
        <ArticleFeatured 
          type="image"
          srcSet={visualMo}
          src={visual}
          title="HANWAG SOLE PEOPLE"
          //excerpt="Gleich hinter den Wolkenkratzern beginnt in Hongkong die Natur – mit grünen Hügeln, Sandbuchten und Wanderwegen."
          //link="/know-how"
        />
    </div>
  )
}

export default SolePeople