export interface VendorLeafCategory {
  _id: string;
  name: string;
  parent_id: string | null;
  category_image?: string | null;
}

export interface VendorLeafCategoryPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface VendorLeafCategoryListResponse {
  success: boolean;
  code: number;
  message: string;
  data: VendorLeafCategory[];
  pagination?: VendorLeafCategoryPagination;
}

export interface GetVendorLeafCategoriesParams {
  page?: number;
  limit?: number;
  search?: string;
}
