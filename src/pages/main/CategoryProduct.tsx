import ProductItem from "./ProductItem";
import type { ProductItem as ProductItemType } from "./ProductItem";

type CategoryProductProps = {
    items: ProductItemType[];
    moreButtonText?: string;
    onMoreClick?: () => void;
};

const CategoryProduct = ({ items = [], moreButtonText, onMoreClick }: CategoryProductProps) => {
    return (
        <div className="category-product">
            <ul className="category-product__list">
                {items.map((item) => (
                    <li key={item.id}>
                        <ProductItem item={item} />
                    </li>
                ))}
            </ul>
            {onMoreClick && moreButtonText && (
                <div className="category-product__footer">
                    <button className="category-product__more-btn" onClick={onMoreClick}>
                        {moreButtonText}
                    </button>
                </div>
            )}
        </div>
    );
};

export default CategoryProduct;
