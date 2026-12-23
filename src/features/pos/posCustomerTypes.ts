export interface PosCustomerAddress {
  _id?: string;
  user_id?: string | null;
  fullName: string;
  countryCode: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  label: string;
  landmark: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  isDefault: boolean;
  latitude: number | null;
  longitude: number | null;
}

export interface PosCustomer {
  _id: string;
  user_id: string;
  name: string;
  email: string;
  phone: string;
  countryCode: string;
  profilePicture: string;
  order_count: number;
  last_order_at: string | null;
  pending_amount?: number;
  address: PosCustomerAddress | null;
}

export interface PosCustomerPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface PosCustomerListParams {
  store_id: string;
  page?: number;
  limit?: number;
  search?: string;
}

export interface PosCustomerListResponse {
  success: boolean;
  code: number;
  message: string;
  data: PosCustomer[];
  pagination: PosCustomerPagination;
}

export interface PosAddCustomerResponse {
  success: boolean;
  code: number;
  message: string;
  data: PosCustomer;
}

export interface PosUpdateCustomerPayload {
  customerId: string;
  body: FormData;
}

export type PosUpdateCustomerResponse = PosAddCustomerResponse;

export interface PosCustomerOrder {
  _id: string;
  order_total: number;
  paymentMethod: string;
  paymentReceived: number;
  status: string;
  createdAt: string;
  paid_amount: number;
  pending_amount: number;
  payment_status: string;
}

export interface PosCustomerOrdersData {
  customer_id: string;
  store_id: string;
  paid_amount: number;
  pending_amount: number;
  orders: PosCustomerOrder[];
}

export interface PosCustomerOrdersParams {
  customerId: string;
  store_id: string;
}

export interface PosCustomerOrdersResponse {
  success: boolean;
  code: number;
  message: string;
  data: PosCustomerOrdersData;
}

export interface PosCustomerPaymentOrderInput {
  order_id: string;
  amount: number;
}

export interface PosCustomerPaymentPayload {
  customerId: string;
  store_id: string;
  amount: number;
  method: "COD";
  orders: PosCustomerPaymentOrderInput[];
}

export interface PosCustomerPaymentData {
  customer_id: string;
  store_id: string;
  amount: number;
  method: string;
  pending_amount: number;
  orders: PosCustomerOrder[];
}

export interface PosCustomerPaymentResponse {
  success: boolean;
  code: number;
  message: string;
  data: PosCustomerPaymentData;
}
