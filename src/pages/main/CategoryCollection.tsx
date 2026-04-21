import CategoryCollectionItem from "./CategoryCollectionItem";
import type { CategoryItem } from "./CategoryCollectionItem";

type CategoryCollectionProps = {
    items: CategoryItem[];
    moreButtonText?: string;
    onMoreClick?: () => void;
};

const CategoryCollection = ({
    items = [],
    moreButtonText,
    onMoreClick,
}: CategoryCollectionProps) => {
    return (
        <div className="category-collection">
            <ul className="category-collection__list">
                {items.map((item) => (
                    <li key={item.id}>
                        <CategoryCollectionItem item={item} />
                    </li>
                ))}
            </ul>
            {onMoreClick && moreButtonText && (
                <div className="category-collection__footer">
                    <button className="category-collection__more-btn" onClick={onMoreClick}>
                        {moreButtonText}
                    </button>
                </div>
            )}
        </div>
    );
};

export default CategoryCollection;
