import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { LuEye, LuPencil, LuSearch, LuUserPlus } from "react-icons/lu";
import { VENDOR_ROUTES } from "../../../routes";
import { useHeader } from "../../../layout/LayoutContext";
import { useFetchVendorActiveStoresQuery } from "../../../features/store/storeApi";
import { useGetPosCustomersQuery } from "../../../features/pos/posCustomerApi";
import type { PosCustomer } from "../../../features/pos/posCustomerTypes";
import { resolvePosImage } from "./posHelpers";
import PosCustomerFormModal from "./PosCustomerFormModal";
import "../../../styles/pos/ProductListing.css";
import "../../../styles/pos/CustomerList.css";

const PAGE_LIMIT = 15;

const getInitials = (name?: string) => {
  const parts = (name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "C";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return `${parts[0].charAt(0)}${parts[parts.length - 1].charAt(0)}`.toUpperCase();
};

const formatPhone = (customer: PosCustomer) => {
  const code = customer.countryCode?.trim();
  const phone = customer.phone?.trim();
  if (code && phone) return `${code} ${phone}`;
  return phone || "—";
};

const formatAddress = (customer: PosCustomer) => {
  const address = customer.address;
  if (!address) return "—";
  return (
    [address.addressLine1, address.city, address.state]
      .map((part) => part?.trim())
      .filter(Boolean)
      .join(", ") || "—"
  );
};

const CustomerList = () => {
  const navigate = useNavigate();
  const { setHeaderConfig } = useHeader();
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: storesData } = useFetchVendorActiveStoresQuery();
  const stores = storesData?.data ?? [];

  const storeId = searchParams.get("store_id") || stores[0]?._id || "";
  const selectedStore = stores.find((store) => store._id === storeId);

  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<PosCustomer | null>(
    null,
  );

  useEffect(() => {
    setHeaderConfig({
      title: "Customer List",
      subtitle: "Search, add, update, and view POS customers",
      backTo: null,
    });
  }, [setHeaderConfig]);

  useEffect(() => {
    if (!searchParams.get("store_id") && stores[0]?._id) {
      setSearchParams({ store_id: stores[0]._id }, { replace: true });
    }
  }, [searchParams, setSearchParams, stores]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetPosCustomersQuery(
      {
        store_id: storeId,
        page,
        limit: PAGE_LIMIT,
        search: search || undefined,
      },
      { skip: !storeId },
    );

  const customers = data?.data ?? [];
  const pagination = data?.pagination;
  const rangeStart = pagination
    ? (pagination.page - 1) * pagination.limit + 1
    : 0;
  const rangeEnd = pagination
    ? Math.min(pagination.page * pagination.limit, pagination.total)
    : 0;

  return (
    <div className="pos-customer-page">
      <div className="pos-customer-toolbar">
        <select
          className="pos-store-filter"
          value={storeId}
          onChange={(event) => {
            setSearchParams({ store_id: event.target.value }, { replace: true });
            setPage(1);
          }}
          aria-label="Filter by store"
        >
          {stores.map((store) => (
            <option key={store._id} value={store._id}>
              {store.store_name}
            </option>
          ))}
        </select>

        <div className="pos-customer-toolbar-actions">
          <div className="pos-search">
            <LuSearch size={16} />
            <input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search name, email, or phone"
              aria-label="Search customers"
            />
          </div>

          <button
            type="button"
            className="pos-customer-add-btn"
            onClick={() => setIsAddOpen(true)}
            disabled={!storeId}
          >
            <LuUserPlus size={18} />
            <span>Add new customer</span>
          </button>
        </div>
      </div>

      {!storeId ? (
        <div className="pos-state">
          <p>Select a store to view customers.</p>
        </div>
      ) : isLoading ? (
        <div className="pos-customer-table-wrap">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="pos-customer-skeleton" />
          ))}
        </div>
      ) : isError ? (
        <div className="pos-state">
          <p>
            Couldn't load customers
            {error && "status" in error ? ` (${error.status})` : ""}.
          </p>
          <button
            type="button"
            className="pos-retry-btn"
            onClick={() => refetch()}
          >
            Retry
          </button>
        </div>
      ) : customers.length === 0 ? (
        <div className="pos-state">
          <p>
            {search
              ? `No customers match "${search}".`
              : "No customers found for this store."}
          </p>
        </div>
      ) : (
        <div
          className={`pos-customer-table-wrap ${isFetching ? "pos-customer-table-wrap--fetching" : ""}`}
        >
          <table className="pos-customer-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Address</th>
                <th>Orders</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => {
                const imageSrc = resolvePosImage(customer.profilePicture);
                return (
                  <tr key={customer._id}>
                    <td>
                      <div className="pos-customer-identity">
                        {imageSrc ? (
                          <img
                            src={imageSrc}
                            alt={customer.name || "Customer"}
                            className="pos-customer-avatar"
                            onError={(event) => {
                              event.currentTarget.style.display = "none";
                              const fallback = event.currentTarget
                                .nextElementSibling as HTMLElement | null;
                              if (fallback) fallback.style.display = "inline-flex";
                            }}
                          />
                        ) : null}
                        <span
                          className="pos-customer-avatar pos-customer-avatar--fallback"
                          style={{ display: imageSrc ? "none" : "inline-flex" }}
                        >
                          {getInitials(customer.name)}
                        </span>
                        <div>
                          <strong>{customer.name || "Unnamed customer"}</strong>
                          <span className="pos-customer-mobile-meta">
                            {formatPhone(customer)}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td>{formatPhone(customer)}</td>
                    <td>{customer.email || "—"}</td>
                    <td>{formatAddress(customer)}</td>
                    <td>{customer.order_count ?? 0}</td>
                    <td>
                      <div className="pos-customer-actions">
                        <button
                          type="button"
                          className="pos-customer-view-btn"
                          onClick={() => {
                            const params = new URLSearchParams();
                            if (storeId) params.set("store_id", storeId);
                            if (customer.name) params.set("name", customer.name);
                            navigate(
                              `${VENDOR_ROUTES.posCustomerOrders.replace(":customerId", customer._id)}?${params.toString()}`,
                            );
                          }}
                        >
                          <LuEye size={14} />
                          <span>View</span>
                        </button>
                        <button
                          type="button"
                          className="pos-customer-edit-btn"
                          onClick={() => setEditingCustomer(customer)}
                        >
                          <LuPencil size={14} />
                          <span>Edit</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {pagination && pagination.total > 0 && (
        <div className="pos-pagination">
          <span>
            Showing <strong>{rangeStart}</strong>–<strong>{rangeEnd}</strong> of{" "}
            <strong>{pagination.total}</strong>
          </span>
          <div className="pos-pagination-controls">
            <button
              type="button"
              disabled={!pagination.hasPrevPage}
              onClick={() => setPage((current) => current - 1)}
            >
              Previous
            </button>
            <span>
              Page {pagination.page} of {pagination.totalPages}
            </span>
            <button
              type="button"
              disabled={!pagination.hasNextPage}
              onClick={() => setPage((current) => current + 1)}
            >
              Next
            </button>
          </div>
        </div>
      )}

      {isAddOpen && (
        <PosCustomerFormModal
          storeId={storeId}
          storeName={selectedStore?.store_name}
          onClose={() => setIsAddOpen(false)}
          onSaved={() => {
            setIsAddOpen(false);
            setPage(1);
            void refetch();
          }}
        />
      )}

      {editingCustomer && (
        <PosCustomerFormModal
          storeId={storeId}
          storeName={selectedStore?.store_name}
          customer={editingCustomer}
          onClose={() => setEditingCustomer(null)}
          onSaved={() => {
            setEditingCustomer(null);
            void refetch();
          }}
        />
      )}
    </div>
  );
};

export default CustomerList;
