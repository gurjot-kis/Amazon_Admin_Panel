import { baseApi } from "../../store/api/baseApi";
import type {
  PosAddCartItemPayload,
  PosAddCartItemResult,
  PosCart,
  PosCartApiResponse,
  PosCartQueryArg,
  PosClearCartPayload,
  PosClearCartResult,
  PosRemoveCartItemPayload,
  PosRemoveCartItemResult,
} from "./posCartTypes";

const cartQuery = ({ store_id, user_id }: PosCartQueryArg) => {
  const params = new URLSearchParams();
  params.set("store_id", store_id);
  if (user_id) params.set("user_id", user_id);
  return params.toString();
};

export const posCartApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPosCart: builder.query<
      PosCartApiResponse<PosCart>,
      string | PosCartQueryArg
    >({
      query: (arg) => {
        const payload = typeof arg === "string" ? { store_id: arg } : arg;
        return {
          url: `/pos/cart?${cartQuery(payload)}`,
          method: "GET",
        };
      },
      extraOptions: { requiresAuth: true },
      providesTags: ["PosCart"],
    }),

    addPosCartItem: builder.mutation<
      PosCartApiResponse<PosAddCartItemResult>,
      PosAddCartItemPayload
    >({
      query: ({ store_id, productId, variantId, quantity = 1, user_id }) => ({
        url: `/pos/cart/items?${cartQuery({ store_id, user_id })}`,
        method: "POST",
        body: {
          store_id,
          productId,
          variantId,
          quantity,
          ...(user_id ? { user_id } : {}),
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

    clearPosCart: builder.mutation<
      PosCartApiResponse<PosClearCartResult>,
      string | PosClearCartPayload
    >({
      query: (arg) => {
        const payload = typeof arg === "string" ? { store_id: arg } : arg;
        return {
          url: `/pos/cart?${cartQuery(payload)}`,
          method: "DELETE",
          body: {
            store_id: payload.store_id,
            ...(payload.user_id ? { user_id: payload.user_id } : {}),
          },
        };
      },
      extraOptions: { requiresAuth: true },
      invalidatesTags: ["PosCart"],
    }),
  }),
});

export const {
  useGetPosCartQuery,
  useAddPosCartItemMutation,
  useDecrementPosCartItemMutation,
  useRemovePosCartItemMutation,
  useClearPosCartMutation,
} = posCartApi;
