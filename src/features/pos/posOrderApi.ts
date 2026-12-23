import { baseApi } from "../../store/api/baseApi";
import type {
  PosPlaceOrderPayload,
  PosPlaceOrderResponse,
} from "./posOrderTypes";

export const posOrderApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    placePosOrder: builder.mutation<PosPlaceOrderResponse, PosPlaceOrderPayload>(
      {
        query: (body) => ({
          url: "/pos/order/place",
          method: "POST",
          body,
        }),
        extraOptions: { requiresAuth: true },
        invalidatesTags: ["PosCart", "Order", "PosCustomer"],
      },
    ),
  }),
});

export const { usePlacePosOrderMutation } = posOrderApi;
