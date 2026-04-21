type CategoryItem = {
    id: number;
    image: string;
    title: string;
    excerpt: string;
    link: string;
};

type Props = {
    item: CategoryItem;
};

const CategoryCollectionItem = ({ item }: Props) => {
    return (
        <div className="categoryItem">
            <a href={item.link} className="categoryItem__link">
                <div className="categoryItem__image-wrap">
                    <img src={item.image} alt={item.title} className="categoryItem__image" />
                </div>
                <div className="categoryItem__content">
                    <div className="categoryItem__content-inner">
                        <h4 className="categoryItem__title">{item.title}</h4>
                        <p className="categoryItem__excerpt">{item.excerpt}</p>  
                    </div>         
                </div>
                <div className="categoryItem__more">
                    <span>MEHR ERFAHREN</span>
                </div>
            </a>
        </div>
    );
};

export type { CategoryItem };
export default CategoryCollectionItem;
