type ProductItem = {
    id: number;
    image: string;
    title: string;
    link: string;
};

type Props = {
    item: ProductItem;
};

const ProductItem = ({ item }: Props) => {
    return (
        <div className="categoryProdItem">
            <a href={item.link} className="categoryProdItem__link">
                <div className="categoryProdItem__image-wrap">
                    <img src={item.image} alt={item.title} className="categoryProdItem__image" />
                </div>
                <div className="categoryProdItem__content">
                    <div className="categoryProdItem__content-inner">
                        <h4 className="categoryProdItem__title">{item.title}</h4> 
                    </div>         
                </div>                
            </a>
        </div>
    );
};

export type { ProductItem };
export default ProductItem;
