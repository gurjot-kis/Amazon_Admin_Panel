import { baseApi } from "../../store/api/baseApi";
import type {
  GetVendorLeafCategoriesParams,
  VendorLeafCategoryListResponse,
} from "./posCategoryTypes";

const CATEGORY_PAGE_LIMIT = 10;

export const posCategoryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getVendorLeafCategories: builder.query<
      VendorLeafCategoryListResponse,
      GetVendorLeafCategoriesParams | void
    >({
      query: ({ page = 1, limit = CATEGORY_PAGE_LIMIT, search } = {}) => {
        const params = new URLSearchParams();
        params.set("page", String(page));
        params.set("limit", String(limit));
        if (search?.trim()) params.set("search", search.trim());

        return {
          url: `/vendor/category/leaf?${params.toString()}`,
          method: "GET",
        };
      },
      extraOptions: { requiresAuth: true },
      providesTags: ["Category"],
    }),
  }),
});

export const { useGetVendorLeafCategoriesQuery } = posCategoryApi;
