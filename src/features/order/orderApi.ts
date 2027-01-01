import { baseApi } from "../../store/api/baseApi";
import type {
  GetAdminOrderCountParams,
  GetAdminOrderCountResponse,
  GetAdminVendorOrdersParams,
  GetAdminVendorOrdersResponse,
  GetOrderByIdResponse,
  GetOrdersParams,
  GetOrdersResponse,
  UpdateOrderStatusRequest,
  UpdateOrderStatusResponse,
} from "./orderTypes";

export const orderApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllOrders: builder.query<GetOrdersResponse, GetOrdersParams>({
      query: ({
        page,
        limit,
        status,
        search,
        store_id,
        order_type,
        date,
        from_date,
        to_date,
      }) => {
        const params = new URLSearchParams();
        if (page !== undefined) params.set("page", String(page));
        if (limit !== undefined) params.set("limit", String(limit));
        if (status) params.set("status", status);
        if (search) params.set("search", search);
        if (store_id) params.set("store_id", store_id);
        if (order_type) params.set("order_type", order_type);
        if (date) params.set("date", date);
        if (from_date) params.set("from_date", from_date);
        if (to_date) params.set("to_date", to_date);

        const qs = params.toString();
        return {
          url: `/vendor/orders${qs ? `?${qs}` : ""}`,
          method: "GET",
        };
      },
      extraOptions: { requiresAuth: true },
      providesTags: ["Order"],
    }),

    getOrderById: builder.query<GetOrderByIdResponse, string>({
      query: (orderId) => ({
        url: `/vendor/orders/${orderId}`,
        method: "GET",
      }),
      extraOptions: { requiresAuth: true },
      providesTags: ["Order"],
    }),

    updateOrderStatus: builder.mutation<
      UpdateOrderStatusResponse,
      UpdateOrderStatusRequest
    >({
      query: ({ orderId, status }) => ({
        url: `/vendor/orders/${orderId}/status`,
        method: "PATCH",
        body: { status },
      }),
      extraOptions: { requiresAuth: true },
      invalidatesTags: ["Order"],
    }),

    markOrderPaid: builder.mutation<unknown, string>({
      query: (orderId) => ({
        url: `/vendor/orders/${orderId}/mark-paid`,
        method: "PATCH",
      }),
      extraOptions: { requiresAuth: true },
      invalidatesTags: ["Order"],
    }),

    getAdminOrderCount: builder.query<
      GetAdminOrderCountResponse,
      GetAdminOrderCountParams
    >({
      query: ({ search, vendor_id, page, limit } = {}) => {
        const params = new URLSearchParams();

        if (search) params.set("search", search);
        if (vendor_id) params.set("vendor_id", vendor_id);
        if (page !== undefined) params.set("page", String(page));
        if (limit !== undefined) params.set("limit", String(limit));

        const qs = params.toString();

        return {
          url: `/admin/order/count${qs ? `?${qs}` : ""}`,
          method: "GET",
        };
      },
      extraOptions: { requiresAuth: true },
      providesTags: ["Order"],
    }),

    getAdminVendorOrders: builder.query<
      GetAdminVendorOrdersResponse,
      GetAdminVendorOrdersParams
    >({
      query: ({
        vendor_id,
        store_id,
        status,
        order_type,
        search,
        page,
        limit,
        date,
        from_date,
        to_date,
      }) => ({
        url: `/admin/order/vendor/${vendor_id}`,
        params: {
          ...(store_id ? { store_id } : {}),
          ...(status ? { status } : {}),
          ...(order_type && order_type !== "all" ? { order_type } : {}),
          ...(search ? { search } : {}),
          ...(page ? { page } : {}),
          ...(limit ? { limit } : {}),
          ...(date ? { date } : {}),
          ...(from_date ? { from_date } : {}),
          ...(to_date ? { to_date } : {}),
        },
      }),
      extraOptions: { requiresAuth: true },
    }),

    getAdminVendorOrderById: builder.query<
      GetOrderByIdResponse,
      { vendorId: string; orderId: string }
    >({
      query: ({ vendorId, orderId }) => ({
        url: `/admin/order/vendor/${vendorId}/${orderId}`,
        method: "GET",
      }),
      extraOptions: { requiresAuth: true },
      providesTags: ["Order"],
    }),
  }),
});

export const {
  //  Vendor APIs
  useGetAllOrdersQuery,
  useGetOrderByIdQuery,
  useUpdateOrderStatusMutation,
  useMarkOrderPaidMutation,
  // Admin Routes APIs
  useGetAdminOrderCountQuery,
  useGetAdminVendorOrdersQuery,
  useGetAdminVendorOrderByIdQuery,
} = orderApi;
