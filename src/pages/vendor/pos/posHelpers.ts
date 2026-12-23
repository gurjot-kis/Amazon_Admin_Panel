import type { Product } from "../../../features/product/productTypes";

export const resolvePosImage = (path?: string | null): string | null => {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;
  const base = String(import.meta.env.VITE_API_ASSET_URL ?? "").replace(
    /\/+$/,
    "",
  );
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
};

export const formatPosPrice = (value: number, currency = "INR") =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);

export const getProductSellingPrice = (product: Product): number | null => {
  if (product.hasVariants) {
    return product.priceRange?.min ?? product.sellingPrice ?? null;
  }
  return product.sellingPrice ?? product.price ?? null;
};

export const getProductMrp = (product: Product): number | null => {
  if (product.hasVariants) return null;
  if (product.price == null) return null;
  const selling = getProductSellingPrice(product);
  if (selling == null || product.price <= selling) return null;
  return product.price;
};

export const getDiscountPercent = (product: Product): number | null => {
  const selling = getProductSellingPrice(product);
  const mrp = getProductMrp(product);
  if (selling == null || mrp == null || mrp <= 0) return null;
  return Math.round(((mrp - selling) / mrp) * 100);
};

export const isProductOutOfStock = (product: Product): boolean =>
  product.stockStatus === "out_of_stock" || product.stock <= 0;

const padTime = (value: number) => String(value).padStart(2, "0");

export const formatPickupAt = (date: Date) => {
  const offsetMinutes = -date.getTimezoneOffset();
  const sign = offsetMinutes >= 0 ? "+" : "-";
  const absolute = Math.abs(offsetMinutes);
  const offsetHours = padTime(Math.floor(absolute / 60));
  const offsetMins = padTime(absolute % 60);

  return `${date.getFullYear()}-${padTime(date.getMonth() + 1)}-${padTime(date.getDate())}T${padTime(date.getHours())}:${padTime(date.getMinutes())}:${padTime(date.getSeconds())}${sign}${offsetHours}:${offsetMins}`;
};

export const toDateTimeLocalValue = (date: Date) =>
  `${date.getFullYear()}-${padTime(date.getMonth() + 1)}-${padTime(date.getDate())}T${padTime(date.getHours())}:${padTime(date.getMinutes())}`;
