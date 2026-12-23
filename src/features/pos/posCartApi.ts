import { baseApi } from "../../store/api/baseApi";
import type {
  PosAddCartItemPayload,
  PosAddCartItemResult,
  PosCart,
  PosCartApiResponse,
  PosClearCartResult,
  PosRemoveCartItemPayload,
  PosRemoveCartItemResult,
} from "./posCartTypes";

export const posCartApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPosCart: builder.query<PosCartApiResponse<PosCart>, string>({
      query: (storeId) => ({
        url: `/pos/cart?store_id=${encodeURIComponent(storeId)}`,
        method: "GET",
      }),
      extraOptions: { requiresAuth: true },
      providesTags: ["PosCart"],
    }),

    addPosCartItem: builder.mutation<
      PosCartApiResponse<PosAddCartItemResult>,
      PosAddCartItemPayload
    >({
      query: ({ store_id, productId, variantId, quantity = 1 }) => ({
        url: `/pos/cart/items?store_id=${encodeURIComponent(store_id)}`,
        method: "POST",
        body: {
          store_id,
          productId,
          variantId,
          quantity,
        },
      }),
      extraOptions: { requiresAuth: true },
      invalidatesTags: ["PosCart"],
    }),

    decrementPosCartItem: builder.mutation<
      PosCartApiResponse<PosAddCartItemResult>,
      PosAddCartItemPayload
    >({
      query: ({ store_id, productId, variantId, quantity = 1 }) => ({
        url: `/pos/cart/items/decrement?store_id=${encodeURIComponent(store_id)}`,
        method: "PATCH",
        body: {
          store_id,
          productId,
          variantId,
          quantity,
        },
      }),
      extraOptions: { requiresAuth: true },
      invalidatesTags: ["PosCart"],
    }),

    removePosCartItem: builder.mutation<
      PosCartApiResponse<PosRemoveCartItemResult>,
      PosRemoveCartItemPayload
    >({
      query: ({ store_id, productId, variantId }) => ({
        url: `/pos/cart/items?store_id=${encodeURIComponent(store_id)}`,
        method: "DELETE",
        body: {
          store_id,
          productId,
          variantId,
        },
      }),
      extraOptions: { requiresAuth: true },
      invalidatesTags: ["PosCart"],
    }),

    clearPosCart: builder.mutation<PosCartApiResponse<PosClearCartResult>, string>(
      {
        query: (storeId) => ({
          url: `/pos/cart?store_id=${encodeURIComponent(storeId)}`,
          method: "DELETE",
          body: { store_id: storeId },
        }),
        extraOptions: { requiresAuth: true },
        invalidatesTags: ["PosCart"],
      },
    ),
  }),
});

export const {
  useGetPosCartQuery,
  useAddPosCartItemMutation,
  useDecrementPosCartItemMutation,
  useRemovePosCartItemMutation,
  useClearPosCartMutation,
} = posCartApi;
