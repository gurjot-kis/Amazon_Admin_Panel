export interface PosPlaceOrderPayload {
  store_id: string;
  paymentMethod: "COD";
  orderType?: "pickup";
  pickupAt?: string;
  user_id?: string;
  paid_amount?: string | number;
  coupon_code?: string;
  statusType?: string;
}

export interface PosPlaceOrderResult {
  _id?: string;
  grandTotal?: number;
  paymentMethod?: string;
  status?: string;
}

export interface PosPlaceOrderResponse {
  success: boolean;
  code: number;
  message: string;
  data: PosPlaceOrderResult;
}
