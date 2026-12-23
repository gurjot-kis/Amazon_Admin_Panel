export interface PosCartVariantOption {
  type: string | null;
  value: string | null;
}

export interface PosCartVariant {
  sku: string | null;
  options: PosCartVariantOption[];
}

export interface PosCartItem {
  productId: string;
  variantId: string | null;
  name: string;
  slug?: string;
  image?: string | null;
  currency?: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
  variant: PosCartVariant | null;
}

export interface PosCart {
  storeId: string;
  items: PosCartItem[];
  totalItems: number;
  subtotal: number;
  deliveryFee: number;
  handlingFee: number;
  smallCartFee: number;
  grandTotal: number;
  user_id?: string;
}

export interface PosAddCartItemPayload {
  store_id: string;
  productId: string;
  variantId: string | null;
  quantity?: number;
  user_id?: string;
}

export interface PosCartQueryArg {
  store_id: string;
  user_id?: string;
}

export interface PosClearCartPayload {
  store_id: string;
  user_id?: string;
}

export interface PosAddCartItemResult {
  storeId: string;
  productId: string;
  variantId: string | null;
  quantity: number;
  totalItems: number;
  user_id?: string;
}

export interface PosRemoveCartItemPayload {
  store_id: string;
  productId: string;
  variantId: string | null;
}

export interface PosRemoveCartItemResult {
  storeId: string;
  productId: string;
  variantId: string | null;
  quantity: number;
  totalItems: number;
  user_id?: string;
}

export interface PosClearCartResult {
  storeId: string;
  totalItems: number;
  user_id?: string;
}

export interface PosCartApiResponse<T> {
  success: boolean;
  code: number;
  message: string;
  data: T;
}
