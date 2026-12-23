export interface PosPlaceOrderPayload {
  store_id: string;
  paymentMethod: "COD";
  orderType: "pickup";
  pickupAt: string;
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
