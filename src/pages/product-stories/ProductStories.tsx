import ArticleFeatured from "../../components/common/ArticleFeatured"

import visual from "../../assets/BA_3188-2.jpg"
import visualMo from "../../assets/BA_3188-2-375x512.jpg"

const ProductStories = () => {
  return (
    <div className="subTopVisual">
        <ArticleFeatured 
          type="image"
          srcSet={visualMo}
          src={visual}
          title="Hanwag Product stories"          
        />
    </div>
  )
}

export default ProductStories