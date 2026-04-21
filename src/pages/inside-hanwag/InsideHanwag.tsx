import ArticleFeatured from "../../components/common/ArticleFeatured"

import visual from "../../assets/banner_image_desktop.jpg"
import visualMo from "../../assets/banner_image_desktop-750x1024.jpg"

const InsideHanwag = () => {
  return (
    <div className="subTopVisual">
        <ArticleFeatured 
          type="image"
          srcSet={visualMo}
          src={visual}
          title="Made in Europe – from upper to outsole"
          excerpt="Join us on a journey around Europe to visit the suppliers &amp; manufacturers behind our Kaduro."
          link="/know-how"
        />
    </div>
  )
}

export default InsideHanwag