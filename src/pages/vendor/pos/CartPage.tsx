import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { LuSearch, LuShoppingBag } from "react-icons/lu";
import { MdDeleteOutline, MdOutlineImageNotSupported } from "react-icons/md";
import { ConfirmationModal } from "../../../components/common/ConfirmationModal";
import { useHeader } from "../../../layout/LayoutContext";
import { VENDOR_ROUTES } from "../../../routes";
import { useGetProductsQuery } from "../../../features/product/productApi";
import { useFetchVendorActiveStoresQuery } from "../../../features/store/storeApi";
import {
  useAddPosCartItemMutation,
  useClearPosCartMutation,
  useDecrementPosCartItemMutation,
  useGetPosCartQuery,
  useRemovePosCartItemMutation,
} from "../../../features/pos/posCartApi";
import { usePlacePosOrderMutation } from "../../../features/pos/posOrderApi";
import type { PosCartItem } from "../../../features/pos/posCartTypes";
import type { PosCustomer } from "../../../features/pos/posCustomerTypes";
import type {
  Product,
  ProductVariant,
} from "../../../features/product/productTypes";
import PosCheckoutModal from "./PosCheckoutModal";
import PosProductCard from "./PosProductCard";
import PosVariantModal from "./PosVariantModal";
import {
  formatPickupAt,
  formatPosPrice,
  isProductOutOfStock,
  resolvePosImage,
} from "./posHelpers";
import "../../../styles/pos/ProductListing.css";
import "../../../styles/pos/CartPage.css";

const PAGE_LIMIT = 10;

const getErrorMessage = (err: unknown, fallback: string) => {
  if (
    err &&
    typeof err === "object" &&
    "data" in err &&
    err.data &&
    typeof err.data === "object" &&
    "message" in err.data &&
    typeof err.data.message === "string"
  ) {
    return err.data.message;
  }
  return fallback;
};

const lineKey = (item: PosCartItem) =>
  `${item.productId}:${item.variantId ?? "simple"}`;

const variantLabel = (item: PosCartItem) => {
  if (!item.variant) return null;
  const options = item.variant.options
    ?.map((option) => option.value)
    .filter(Boolean)
    .join(" / ");
  return options || item.variant.sku;
};

const CartPage = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { setHeaderConfig } = useHeader();
  const { data: storesData } = useFetchVendorActiveStoresQuery();
  const stores = storesData?.data ?? [];

  const storeId = searchParams.get("store_id") || stores[0]?._id || "";
  const [updatingKey, setUpdatingKey] = useState<string | null>(null);
  const [updatingProductId, setUpdatingProductId] = useState<string | null>(
    null,
  );
  const [isClearModalOpen, setIsClearModalOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isPartialPlacing, setIsPartialPlacing] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [variantProduct, setVariantProduct] = useState<Product | null>(null);

  const [addPosCartItem] = useAddPosCartItemMutation();
  const [decrementPosCartItem] = useDecrementPosCartItemMutation();
  const [removePosCartItem] = useRemovePosCartItemMutation();
  const [clearPosCart, { isLoading: isClearing }] = useClearPosCartMutation();
  const [placePosOrder, { isLoading: isPlacingOrder }] =
    usePlacePosOrderMutation();
  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetPosCartQuery(storeId, { skip: !storeId });
  const {
    data: productsData,
    isLoading: isProductsLoading,
    isFetching: isProductsFetching,
    isError: isProductsError,
    error: productsError,
    refetch: refetchProducts,
  } = useGetProductsQuery(
    {
      page,
      limit: PAGE_LIMIT,
      search: search || undefined,
      status: "active",
      store_id: storeId || undefined,
    },
    { skip: !storeId || !search },
  );

  const cart = data?.data;
  const items = cart?.items ?? [];
  const selectedStore = stores.find((store) => store._id === storeId);
  const isBusy =
    Boolean(updatingKey) || isClearing || isPlacingOrder || isPartialPlacing;
  const products = productsData?.data ?? [];
  const pagination = productsData?.pagination;

  const quantityByProduct = useMemo(() => {
    const map: Record<string, number> = {};
    items.forEach((item) => {
      const productId = String(item.productId);
      map[productId] = (map[productId] ?? 0) + item.quantity;
    });
    return map;
  }, [items]);

  useEffect(() => {
    setHeaderConfig({
      title: "Cart",
      subtitle: "Review items added from POS",
      backTo: VENDOR_ROUTES.posProductListing,
      backTitle: "Back to product listing",
    });
  }, [setHeaderConfig]);

  useEffect(() => {
    if (!searchParams.get("store_id") && stores[0]?._id) {
      setSearchParams({ store_id: stores[0]._id }, { replace: true });
    }
  }, [searchParams, setSearchParams, stores]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const rangeStart = pagination
    ? (pagination.page - 1) * pagination.limit + 1
    : 0;
  const rangeEnd = pagination
    ? Math.min(pagination.page * pagination.limit, pagination.total)
    : 0;

  const handleIncrease = async (item: PosCartItem) => {
    if (!storeId || isBusy) return;
    setUpdatingKey(lineKey(item));
    try {
      await addPosCartItem({
        store_id: storeId,
        productId: String(item.productId),
        variantId: item.variantId,
        quantity: 1,
      }).unwrap();
    } catch (err) {
      toast.error("Could not update cart", {
        description: getErrorMessage(err, "Please try again."),
      });
    } finally {
      setUpdatingKey(null);
    }
  };

  const handleDecrease = async (item: PosCartItem) => {
    if (!storeId || isBusy) return;
    setUpdatingKey(lineKey(item));
    try {
      await decrementPosCartItem({
        store_id: storeId,
        productId: String(item.productId),
        variantId: item.variantId,
        quantity: 1,
      }).unwrap();
    } catch (err) {
      toast.error("Could not update cart", {
        description: getErrorMessage(err, "Please try again."),
      });
    } finally {
      setUpdatingKey(null);
    }
  };

  const handleRemove = async (item: PosCartItem) => {
    if (!storeId || isBusy) return;
    setUpdatingKey(lineKey(item));
    try {
      const response = await removePosCartItem({
        store_id: storeId,
        productId: String(item.productId),
        variantId: item.variantId ?? null,
      }).unwrap();
      toast.success(response.message || "Item removed from cart", {
        description: item.name,
      });
    } catch (err) {
      toast.error("Could not remove item", {
        description: getErrorMessage(err, "Please try again."),
      });
    } finally {
      setUpdatingKey(null);
    }
  };

  const placeOrder = async (
    pickupAt: string,
    statusType?: string,
    paidAmount?: string,
  ) => {
    if (!storeId || isBusy) return;
    try {
      const response = await placePosOrder({
        store_id: storeId,
        paymentMethod: "COD",
        orderType: "pickup",
        pickupAt,
        ...(statusType ? { statusType } : {}),
        ...(paidAmount != null ? { paid_amount: paidAmount } : {}),
      }).unwrap();
      setIsCheckoutOpen(false);
      toast.success(response.message || "Order placed successfully");
    } catch (err) {
      toast.error("Could not place order", {
        description: getErrorMessage(err, "Please try again."),
      });
    }
  };

  const handleCashOrder = () => {
    void placeOrder(
      formatPickupAt(new Date(Date.now() + 60 * 1000)),
      "1",
      String(cart?.subtotal ?? 0),
    );
  };

  const handlePickupOrder = (pickupLocalValue: string) => {
    const pickupDate = new Date(pickupLocalValue);
    if (Number.isNaN(pickupDate.getTime())) {
      toast.error("Select a valid pickup date and time");
      return;
    }
    void placeOrder(formatPickupAt(pickupDate));
  };

  const handlePartialOrder = async (
    customer: PosCustomer,
    paidAmount: number,
  ) => {
    if (!storeId || isBusy || items.length === 0) return;
    setIsPartialPlacing(true);
    try {
      await clearPosCart({
        store_id: storeId,
        user_id: customer._id,
      }).unwrap();

      for (const item of items) {
        await addPosCartItem({
          store_id: storeId,
          user_id: customer._id,
          productId: String(item.productId),
          variantId: item.variantId,
          quantity: item.quantity,
        }).unwrap();
      }

      const response = await placePosOrder({
        store_id: storeId,
        paymentMethod: "COD",
        paid_amount: String(paidAmount),
        user_id: customer._id,
        coupon_code: "",
        orderType: "pickup",
        pickupAt: formatPickupAt(new Date(Date.now() + 60 * 1000)),
        statusType: "1",
      }).unwrap();

      await clearPosCart(storeId).unwrap();
      setIsCheckoutOpen(false);
      toast.success(response.message || "Order placed successfully", {
        description: customer.name,
      });
    } catch (err) {
      toast.error("Could not place order", {
        description: getErrorMessage(err, "Please try again."),
      });
    } finally {
      setIsPartialPlacing(false);
    }
  };

  const handleClearCart = async () => {
    if (!storeId || isBusy) return;
    try {
      const response = await clearPosCart(storeId).unwrap();
      setIsClearModalOpen(false);
      toast.success(response.message || "Cart cleared successfully");
    } catch (err) {
      toast.error("Could not clear cart", {
        description: getErrorMessage(err, "Please try again."),
      });
    }
  };

  const addItemToCart = async ({
    product,
    variantId,
    name,
  }: {
    product: Product;
    variantId: string | null;
    name: string;
  }) => {
    if (!storeId) {
      toast.error("Store required", {
        description: "Select a store before adding items to the cart.",
      });
      return;
    }

    setUpdatingProductId(product._id);
    try {
      const response = await addPosCartItem({
        store_id: storeId,
        productId: product._id,
        variantId,
        quantity: 1,
      }).unwrap();

      toast.success(response.message || "Item added to cart", {
        description: name,
      });
    } catch (err) {
      toast.error("Could not add to cart", {
        description: getErrorMessage(err, "Please try again."),
      });
    } finally {
      setUpdatingProductId(null);
    }
  };

  const handleAddProduct = (product: Product) => {
    if (isProductOutOfStock(product) || updatingProductId) return;
    if (product.hasVariants) {
      setVariantProduct(product);
      return;
    }
    void addItemToCart({
      product,
      variantId: null,
      name: product.name,
    });
  };

  const handleIncreaseProduct = (product: Product) => {
    if (updatingProductId) return;
    if (product.hasVariants) {
      setVariantProduct(product);
      return;
    }
    void addItemToCart({
      product,
      variantId: null,
      name: product.name,
    });
  };

  const handleDecreaseProduct = async (product: Product) => {
    if (updatingProductId || !storeId) return;

    const matchingItems = items.filter(
      (item) => String(item.productId) === product._id,
    );
    const line = matchingItems[matchingItems.length - 1];
    if (!line) return;

    setUpdatingProductId(product._id);
    try {
      await decrementPosCartItem({
        store_id: storeId,
        productId: product._id,
        variantId: line.variantId,
        quantity: 1,
      }).unwrap();
    } catch (err) {
      toast.error("Could not update cart", {
        description: getErrorMessage(err, "Please try again."),
      });
    } finally {
      setUpdatingProductId(null);
    }
  };

  const handleVariantSelect = (variant: ProductVariant) => {
    if (!variantProduct) return;
    const product = variantProduct;
    setVariantProduct(null);
    void addItemToCart({
      product,
      variantId: variant._id,
      name: `${product.name} (${variant.sku})`,
    });
  };

  return (
    <div className="pos-cart-page">
      <div className="pos-cart-toolbar">
        <div>
          <h2>POS Cart</h2>
          <p>
            {selectedStore?.store_name || "Store"} ·{" "}
            {cart?.totalItems ?? 0} item
            {(cart?.totalItems ?? 0) === 1 ? "" : "s"}
          </p>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            className="pos-cart-clear"
            onClick={() => setIsClearModalOpen(true)}
            disabled={isBusy}
          >
            Clear cart
          </button>
        )}
      </div>

      <div className="pos-cart-search-bar">
        <div className="pos-search">
          <LuSearch size={16} />
          <input
            type="search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search products..."
            aria-label="Search products"
          />
        </div>
      </div>

      {search && (
        <div className="pos-cart-search-results">
          {isProductsLoading ? (
            <div className="pos-grid">
              {Array.from({ length: PAGE_LIMIT }).map((_, index) => (
                <div key={index} className="pos-card pos-card--skeleton" />
              ))}
            </div>
          ) : isProductsError ? (
            <div className="pos-state">
              <p>
                Couldn't load products
                {productsError && "status" in productsError
                  ? ` (${productsError.status})`
                  : ""}
                .
              </p>
              <button
                type="button"
                className="pos-retry-btn"
                onClick={() => refetchProducts()}
              >
                Retry
              </button>
            </div>
          ) : products.length === 0 ? (
            <div className="pos-state">
              <p>No products match "{search}".</p>
            </div>
          ) : (
            <div
              className={`pos-grid ${isProductsFetching ? "pos-grid--fetching" : ""}`}
            >
              {products.map((product) => (
                <PosProductCard
                  key={product._id}
                  product={product}
                  quantity={quantityByProduct[product._id] ?? 0}
                  isUpdating={updatingProductId === product._id}
                  onAdd={handleAddProduct}
                  onIncrease={handleIncreaseProduct}
                  onDecrease={handleDecreaseProduct}
                />
              ))}
            </div>
          )}

          {pagination && pagination.total > 0 && (
            <div className="pos-pagination">
              <span>
                Showing <strong>{rangeStart}</strong>–<strong>{rangeEnd}</strong>{" "}
                of <strong>{pagination.total}</strong>
              </span>
              <div className="pos-pagination-controls">
                <button
                  type="button"
                  disabled={!pagination.hasPrevPage}
                  onClick={() => setPage((current) => current - 1)}
                >
                  Previous
                </button>
                <span>
                  Page {pagination.page} of {pagination.totalPages}
                </span>
                <button
                  type="button"
                  disabled={!pagination.hasNextPage}
                  onClick={() => setPage((current) => current + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {!storeId ? (
        <div className="pos-cart-state">
          <p>Select a store to view the cart.</p>
        </div>
      ) : isLoading ? (
        <div className="pos-cart-state">
          <p>Loading cart…</p>
        </div>
      ) : isError ? (
        <div className="pos-cart-state">
          <p>
            Couldn't load cart
            {error && "status" in error ? ` (${error.status})` : ""}.
          </p>
          <button type="button" onClick={() => refetch()}>
            Retry
          </button>
        </div>
      ) : items.length === 0 ? (
        <div className="pos-cart-state">
          <LuShoppingBag size={28} />
          <p>Your cart is empty.</p>
          <button
            type="button"
            onClick={() => navigate(VENDOR_ROUTES.posProductListing)}
          >
            Continue shopping
          </button>
        </div>
      ) : (
        <div className={`pos-cart-layout ${isFetching ? "is-fetching" : ""}`}>
          <div className="pos-cart-items">
            {items.map((item) => {
              const image = resolvePosImage(item.image);
              const options = variantLabel(item);
              const key = lineKey(item);
              return (
                <article key={key} className="pos-cart-item">
                  <div className="pos-cart-item-image">
                    {image ? (
                      <img src={image} alt={item.name} />
                    ) : (
                      <MdOutlineImageNotSupported size={22} />
                    )}
                  </div>
                  <div className="pos-cart-item-info">
                    <h3>{item.name}</h3>
                    {options && <p>{options}</p>}
                    <span>
                      {formatPosPrice(item.unitPrice, item.currency || "INR")}{" "}
                      each
                    </span>
                  </div>
                  <div className="pos-qty">
                    <button
                      type="button"
                      className="pos-qty-btn"
                      onClick={() => handleDecrease(item)}
                      disabled={isBusy}
                      aria-label={`Decrease ${item.name} quantity`}
                    >
                      −
                    </button>
                    <span className="pos-qty-value">{item.quantity}</span>
                    <button
                      type="button"
                      className="pos-qty-btn"
                      onClick={() => handleIncrease(item)}
                      disabled={isBusy}
                      aria-label={`Increase ${item.name} quantity`}
                    >
                      +
                    </button>
                  </div>
                  <div className="pos-cart-item-actions">
                    <div className="pos-cart-item-total">
                      {formatPosPrice(item.lineTotal, item.currency || "INR")}
                    </div>
                    <button
                      type="button"
                      className="pos-cart-remove"
                      onClick={() => handleRemove(item)}
                      disabled={isBusy}
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      <MdDeleteOutline size={16} />
                      Remove
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="pos-cart-summary">
            <h3>Order summary</h3>
            <div className="pos-cart-summary-row pos-cart-summary-total">
              <span>Grand total</span>
              <strong>{formatPosPrice(cart?.subtotal ?? 0)}</strong>
            </div>
            <button
              type="button"
              className="pos-cart-continue"
              onClick={() => setIsCheckoutOpen(true)}
              disabled={isBusy}
            >
              Select Option
            </button>
          </aside>
        </div>
      )}

      <ConfirmationModal
        isOpen={isClearModalOpen}
        onClose={() => {
          if (!isClearing) setIsClearModalOpen(false);
        }}
        onConfirm={() => {
          void handleClearCart();
        }}
        isLoading={isClearing}
        title="Clear cart"
        confirmText="Clear cart"
        message="Remove all items from this store cart? This action cannot be undone."
      />

      {isCheckoutOpen && (
        <PosCheckoutModal
          storeId={storeId}
          orderTotal={cart?.subtotal ?? 0}
          isPlacing={isPlacingOrder || isPartialPlacing}
          onClose={() => {
            if (!isPlacingOrder && !isPartialPlacing) setIsCheckoutOpen(false);
          }}
          onCash={handleCashOrder}
          onPickup={handlePickupOrder}
          onPartial={(customer, paidAmount) => {
            void handlePartialOrder(customer, paidAmount);
          }}
        />
      )}

      {variantProduct && (
        <PosVariantModal
          productId={variantProduct._id}
          productName={variantProduct.name}
          onClose={() => setVariantProduct(null)}
          onSelect={handleVariantSelect}
        />
      )}
    </div>
  );
};

export default CartPage;
