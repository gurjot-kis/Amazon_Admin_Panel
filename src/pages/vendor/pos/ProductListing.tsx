import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { LuSearch, LuShoppingCart } from "react-icons/lu";
import { useHeader } from "../../../layout/LayoutContext";
import { VENDOR_ROUTES } from "../../../routes";
import { useGetProductsQuery } from "../../../features/product/productApi";
import { useFetchVendorActiveStoresQuery } from "../../../features/store/storeApi";
import type { VendorLeafCategory } from "../../../features/pos/posCategoryTypes";
import PosCategoryDropdown from "./PosCategoryDropdown";
import {
  useAddPosCartItemMutation,
  useDecrementPosCartItemMutation,
  useGetPosCartQuery,
} from "../../../features/pos/posCartApi";
import type { Product } from "../../../features/product/productTypes";
import type { ProductVariant } from "../../../features/product/productTypes";
import PosProductCard from "./PosProductCard";
import PosVariantModal from "./PosVariantModal";
import { isProductOutOfStock } from "./posHelpers";
import "../../../styles/pos/ProductListing.css";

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

const ProductListing = () => {
  const navigate = useNavigate();
  const { setHeaderConfig } = useHeader();
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [storeFilter, setStoreFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] =
    useState<VendorLeafCategory | null>(null);
  const [variantProduct, setVariantProduct] = useState<Product | null>(null);
  const [updatingProductId, setUpdatingProductId] = useState<string | null>(
    null,
  );

  const { data: storesData } = useFetchVendorActiveStoresQuery();
  const stores = storesData?.data ?? [];
  const cartStoreId =
    storeFilter !== "all" ? storeFilter : (stores[0]?._id ?? "");

  const [addPosCartItem] = useAddPosCartItemMutation();
  const [decrementPosCartItem] = useDecrementPosCartItemMutation();
  const { data: cartData } = useGetPosCartQuery(cartStoreId, {
    skip: !cartStoreId,
  });

  useEffect(() => {
    setHeaderConfig({
      title: "Product Listing",
      subtitle: "Browse products available for POS",
      backTo: null,
    });
  }, [setHeaderConfig]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetProductsQuery({
      page,
      limit: PAGE_LIMIT,
      search: search || undefined,
      status: "active",
      store_id: storeFilter === "all" ? undefined : storeFilter,
      category_id: categoryFilter?._id,
    });

  const products = data?.data ?? [];
  const pagination = data?.pagination;
  const cartItems = cartData?.data.items ?? [];
  const cartCount = cartData?.data.totalItems ?? 0;

  const quantityByProduct = useMemo(() => {
    const map: Record<string, number> = {};
    cartItems.forEach((item) => {
      const productId = String(item.productId);
      map[productId] = (map[productId] ?? 0) + item.quantity;
    });
    return map;
  }, [cartItems]);

  const resolveStoreId = (product: Product) => {
    if (storeFilter !== "all") return storeFilter;
    return product.store?._id || cartStoreId;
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
    const storeId = resolveStoreId(product);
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

  const handleAdd = (product: Product) => {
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

  const handleIncrease = (product: Product) => {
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

  const handleDecrease = async (product: Product) => {
    if (updatingProductId) return;

    const storeId = resolveStoreId(product);
    if (!storeId) return;

    const matchingItems = cartItems.filter(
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

  const rangeStart = pagination
    ? (pagination.page - 1) * pagination.limit + 1
    : 0;
  const rangeEnd = pagination
    ? Math.min(pagination.page * pagination.limit, pagination.total)
    : 0;

  return (
    <div className="pos-listing">
      <div className="pos-toolbar">
        <PosCategoryDropdown
          value={categoryFilter}
          onChange={(category) => {
            setCategoryFilter(category);
            setPage(1);
          }}
        />

        <div className="pos-toolbar-actions">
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

          <select
            className="pos-store-filter"
            value={storeFilter}
            onChange={(e) => {
              setStoreFilter(e.target.value);
              setCategoryFilter(null);
              setPage(1);
            }}
            aria-label="Filter by store"
          >
            <option value="all">All stores</option>
            {stores.map((store) => (
              <option key={store._id} value={store._id}>
                {store.store_name}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="pos-cart-pill"
            aria-label={`Cart, ${cartCount} items`}
            onClick={() =>
              navigate(
                cartStoreId
                  ? `${VENDOR_ROUTES.posCart}?store_id=${encodeURIComponent(cartStoreId)}`
                  : VENDOR_ROUTES.posCart,
              )
            }
          >
            <LuShoppingCart size={18} />
            <span>Cart</span>
            <span className="pos-cart-count">{cartCount}</span>
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="pos-grid">
          {Array.from({ length: PAGE_LIMIT }).map((_, index) => (
            <div key={index} className="pos-card pos-card--skeleton" />
          ))}
        </div>
      ) : isError ? (
        <div className="pos-state">
          <p>
            Couldn't load products
            {error && "status" in error ? ` (${error.status})` : ""}.
          </p>
          <button type="button" className="pos-retry-btn" onClick={() => refetch()}>
            Retry
          </button>
        </div>
      ) : products.length === 0 ? (
        <div className="pos-state">
          <p>
            {search
              ? `No products match "${search}".`
              : categoryFilter
                ? "No products found in this category."
                : "No active products found."}
          </p>
        </div>
      ) : (
        <div className={`pos-grid ${isFetching ? "pos-grid--fetching" : ""}`}>
          {products.map((product) => (
            <PosProductCard
              key={product._id}
              product={product}
              quantity={quantityByProduct[product._id] ?? 0}
              isUpdating={updatingProductId === product._id}
              onAdd={handleAdd}
              onIncrease={handleIncrease}
              onDecrease={handleDecrease}
            />
          ))}
        </div>
      )}

      {pagination && pagination.total > 0 && (
        <div className="pos-pagination">
          <span>
            Showing <strong>{rangeStart}</strong>–<strong>{rangeEnd}</strong> of{" "}
            <strong>{pagination.total}</strong>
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

export default ProductListing;
