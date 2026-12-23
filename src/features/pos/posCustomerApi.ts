import { baseApi } from "../../store/api/baseApi";
import type {
  PosAddCustomerResponse,
  PosCustomerListParams,
  PosCustomerListResponse,
  PosCustomerOrdersParams,
  PosCustomerOrdersResponse,
  PosCustomerPaymentPayload,
  PosCustomerPaymentResponse,
  PosUpdateCustomerPayload,
  PosUpdateCustomerResponse,
} from "./posCustomerTypes";

const CUSTOMER_PAGE_LIMIT = 15;

export const posCustomerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPosCustomers: builder.query<
      PosCustomerListResponse,
      PosCustomerListParams
    >({
      query: ({
        store_id,
        page = 1,
        limit = CUSTOMER_PAGE_LIMIT,
        search,
      }) => {
        const params = new URLSearchParams();
        params.set("store_id", store_id);
        params.set("page", String(page));
        params.set("limit", String(limit));
        if (search?.trim()) params.set("search", search.trim());

        return {
          url: `/pos/customer/list?${params.toString()}`,
          method: "GET",
        };
      },
      extraOptions: { requiresAuth: true },
      providesTags: ["PosCustomer"],
    }),

    addPosCustomer: builder.mutation<PosAddCustomerResponse, FormData>({
      query: (body) => ({
        url: "/pos/customer",
        method: "POST",
        body,
      }),
      extraOptions: { requiresAuth: true },
      invalidatesTags: ["PosCustomer"],
    }),

    updatePosCustomer: builder.mutation<
      PosUpdateCustomerResponse,
      PosUpdateCustomerPayload
    >({
      query: ({ customerId, body }) => ({
        url: `/pos/customer/${encodeURIComponent(customerId)}`,
        method: "PUT",
        body,
      }),
      extraOptions: { requiresAuth: true },
      invalidatesTags: ["PosCustomer"],
    }),

    getPosCustomerOrders: builder.query<
      PosCustomerOrdersResponse,
      PosCustomerOrdersParams
    >({
      query: ({ customerId, store_id }) => ({
        url: `/pos/customer/${encodeURIComponent(customerId)}/orders?store_id=${encodeURIComponent(store_id)}`,
        method: "GET",
      }),
      extraOptions: { requiresAuth: true },
      providesTags: ["PosCustomer", "Order"],
    }),

    applyPosCustomerPayment: builder.mutation<
      PosCustomerPaymentResponse,
      PosCustomerPaymentPayload
    >({
      query: ({ customerId, store_id, amount, method, orders }) => ({
        url: `/pos/customer/${encodeURIComponent(customerId)}/payment`,
        method: "POST",
        body: { store_id, amount, method, orders },
      }),
      extraOptions: { requiresAuth: true },
      invalidatesTags: ["PosCustomer", "Order"],
    }),
  }),
});

export const {
  useGetPosCustomersQuery,
  useAddPosCustomerMutation,
  useUpdatePosCustomerMutation,
  useGetPosCustomerOrdersQuery,
  useApplyPosCustomerPaymentMutation,
} = posCustomerApi;
