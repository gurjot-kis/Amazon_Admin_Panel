import { useGetProductByIdQuery } from "../../../features/product/productApi";
import type { ProductVariant } from "../../../features/product/productTypes";
import { formatPosPrice, resolvePosImage } from "./posHelpers";

interface PosVariantModalProps {
  productId: string;
  productName: string;
  onClose: () => void;
  onSelect: (variant: ProductVariant) => void;
}

const variantLabel = (variant: ProductVariant) =>
  variant.combination
    .map((item) => item.variant_option_id?.value)
    .filter(Boolean)
    .join(" / ") || variant.sku;

const PosVariantModal = ({
  productId,
  productName,
  onClose,
  onSelect,
}: PosVariantModalProps) => {
  const { data, isLoading, isError } = useGetProductByIdQuery(productId);
  const variants = (data?.data.variants ?? []).filter(
    (variant) => variant.status === "active",
  );

  return (
    <div className="pos-modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="pos-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pos-variant-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pos-modal-header">
          <h2 id="pos-variant-title">Select option</h2>
          <button
            type="button"
            className="pos-modal-close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <p className="pos-modal-subtitle">{productName}</p>

        {isLoading && <p className="pos-modal-status">Loading options…</p>}
        {isError && (
          <p className="pos-modal-status">Could not load product options.</p>
        )}
        {!isLoading && !isError && variants.length === 0 && (
          <p className="pos-modal-status">No active options available.</p>
        )}

        <div className="pos-variant-list">
          {variants.map((variant) => {
            const image = resolvePosImage(variant.images?.[0]);
            const outOfStock =
              variant.stockStatus === "out_of_stock" || variant.stock <= 0;
            const label = variantLabel(variant);
            return (
              <div
                key={variant._id}
                className={`pos-variant-item ${outOfStock ? "is-oos" : ""}`}
              >
                {image ? (
                  <img src={image} alt="" className="pos-variant-thumb" />
                ) : (
                  <span className="pos-variant-thumb pos-variant-thumb--empty" />
                )}
                <span className="pos-variant-info">
                  <span className="pos-variant-name">{label}</span>
                  <span className="pos-variant-meta">
                    {formatPosPrice(variant.sellingPrice)} ·{" "}
                    {outOfStock ? "Out of stock" : `${variant.stock} in stock`}
                  </span>
                </span>
                <button
                  type="button"
                  className="pos-add-btn pos-variant-add"
                  disabled={outOfStock}
                  onClick={() => onSelect(variant)}
                  aria-label={`Add ${productName} ${label} to cart`}
                >
                  Add to cart
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PosVariantModal;
