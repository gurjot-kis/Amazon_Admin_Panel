import { MdOutlineImageNotSupported } from "react-icons/md";
import type { Product } from "../../../features/product/productTypes";
import {
  formatPosPrice,
  getDiscountPercent,
  getProductMrp,
  getProductSellingPrice,
  isProductOutOfStock,
  resolvePosImage,
} from "./posHelpers";

interface PosProductCardProps {
  product: Product;
  quantity: number;
  isUpdating?: boolean;
  onAdd: (product: Product) => void;
  onIncrease: (product: Product) => void;
  onDecrease: (product: Product) => void;
}

const PosProductCard = ({
  product,
  quantity,
  isUpdating = false,
  onAdd,
  onIncrease,
  onDecrease,
}: PosProductCardProps) => {
  const image = resolvePosImage(product.mainImage);
  const sellingPrice = getProductSellingPrice(product);
  const mrp = getProductMrp(product);
  const discount = getDiscountPercent(product);
  const outOfStock = isProductOutOfStock(product);
  const currency = product.currency || "INR";

  return (
    <article className={`pos-card ${outOfStock ? "pos-card--oos" : ""}`}>
      <div className="pos-card-image-wrap">
        {image ? (
          <img
            src={image}
            alt={product.name}
            className="pos-card-image"
            onError={(e) => {
              e.currentTarget.style.display = "none";
              e.currentTarget.nextElementSibling?.classList.remove("d-none");
            }}
          />
        ) : null}
        <div className={`pos-card-image-fallback ${image ? "d-none" : ""}`}>
          <MdOutlineImageNotSupported size={28} />
        </div>
        {product.hasVariants && (
          <span className="pos-card-variant-badge">Variants</span>
        )}
        {outOfStock && <span className="pos-card-oos-badge">Out of stock</span>}
      </div>

      <div className="pos-card-body">
        <h3 className="pos-card-title" title={product.name}>
          {product.name}
        </h3>

        <p className="pos-card-meta">
          {product.category?.name || "Uncategorized"}
          {product.store?.store_name ? ` · ${product.store.store_name}` : ""}
        </p>

        <div className="pos-card-price-row">
          {sellingPrice != null ? (
            <span className="pos-card-price">
              {formatPosPrice(sellingPrice, currency)}
              {product.hasVariants &&
                product.priceRange &&
                product.priceRange.min !== product.priceRange.max && (
                  <span className="pos-card-price-range"> onwards</span>
                )}
            </span>
          ) : (
            <span className="pos-card-price">—</span>
          )}
        </div>

        {mrp != null && (
          <p className="pos-card-mrp">
            M.R.P. <span>{formatPosPrice(mrp, currency)}</span>
            {discount != null && discount > 0 ? ` (${discount}% off)` : ""}
          </p>
        )}

        <p
          className={`pos-card-stock ${
            outOfStock ? "pos-card-stock--oos" : "pos-card-stock--in"
          }`}
        >
          {outOfStock
            ? "Currently unavailable"
            : product.stock <= 5
              ? `Only ${product.stock} left`
              : `In stock · ${product.stock}`}
        </p>
      </div>

      <div className="pos-card-footer">
        {quantity > 0 ? (
          <div className="pos-qty">
            <button
              type="button"
              className="pos-qty-btn"
              onClick={() => onDecrease(product)}
              disabled={isUpdating}
              aria-label={`Decrease ${product.name} quantity`}
            >
              −
            </button>
            <span className="pos-qty-value">{quantity}</span>
            <button
              type="button"
              className="pos-qty-btn"
              onClick={() => onIncrease(product)}
              disabled={isUpdating || outOfStock || quantity >= product.stock}
              aria-label={`Increase ${product.name} quantity`}
            >
              +
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="pos-add-btn"
            disabled={outOfStock || isUpdating}
            onClick={() => onAdd(product)}
          >
            {isUpdating
              ? "Adding..."
              : product.hasVariants
                ? "See options"
                : "Add to cart"}
          </button>
        )}
      </div>
    </article>
  );
};

export default PosProductCard;
