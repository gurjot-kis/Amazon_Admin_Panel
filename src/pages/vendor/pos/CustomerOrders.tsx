import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { LuEye, LuPencil } from "react-icons/lu";
import { useHeader } from "../../../layout/LayoutContext";
import { VENDOR_ROUTES } from "../../../routes";
import { useFetchVendorActiveStoresQuery } from "../../../features/store/storeApi";
import {
  useGetPosCustomerOrdersQuery,
  useGetPosCustomersQuery,
} from "../../../features/pos/posCustomerApi";
import { formatPosPrice, resolvePosImage } from "./posHelpers";
import PosCustomerPaymentModal from "./PosCustomerPaymentModal";
import "../../../styles/pos/ProductListing.css";
import "../../../styles/pos/CustomerList.css";

const formatDate = (value?: string) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const shortId = (value: string) =>
  value.length > 8 ? value.slice(-8).toUpperCase() : value.toUpperCase();

const getInitials = (name?: string) => {
  const parts = (name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "C";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return `${parts[0].charAt(0)}${parts[parts.length - 1].charAt(0)}`.toUpperCase();
};

const CustomerOrders = () => {
  const navigate = useNavigate();
  const { customerId = "" } = useParams();
  const [searchParams] = useSearchParams();
  const { setHeaderConfig } = useHeader();
  const { data: storesData } = useFetchVendorActiveStoresQuery();
  const stores = storesData?.data ?? [];
  const storeId = searchParams.get("store_id") || stores[0]?._id || "";
  const customerName = searchParams.get("name") || "Customer";
  const [paymentOrderId, setPaymentOrderId] = useState<string | null>(null);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  const listPath = storeId
    ? `${VENDOR_ROUTES.posCustomers}?store_id=${encodeURIComponent(storeId)}`
    : VENDOR_ROUTES.posCustomers;

  useEffect(() => {
    setHeaderConfig({
      title: "Customer Orders",
      subtitle: `Orders for ${customerName}`,
      backTo: listPath,
      backTitle: "Back to customer list",
    });
  }, [customerName, listPath, setHeaderConfig]);

  const { data, isLoading, isError, error, refetch } =
    useGetPosCustomerOrdersQuery(
      { customerId, store_id: storeId },
      { skip: !customerId || !storeId },
    );

  const { data: customerListData } = useGetPosCustomersQuery(
    {
      store_id: storeId,
      page: 1,
      limit: 100,
      search: customerName !== "Customer" ? customerName : undefined,
    },
    { skip: !storeId || !customerId },
  );

  const customer = useMemo(
    () =>
      customerListData?.data.find((item) => item._id === customerId) ?? null,
    [customerId, customerListData?.data],
  );

  const summary = data?.data;
  const orders = summary?.orders ?? [];
  const pendingAmount = summary?.pending_amount ?? 0;
  const displayName = customer?.name || customerName;
  const imageSrc = resolvePosImage(customer?.profilePicture);
  const phone = [customer?.countryCode, customer?.phone]
    .filter(Boolean)
    .join(" ");
  const address = customer?.address
    ? [customer.address.addressLine1, customer.address.city, customer.address.state]
        .map((part) => part?.trim())
        .filter(Boolean)
        .join(", ")
    : "";

  const openPayment = (orderId?: string) => {
    setPaymentOrderId(orderId ?? null);
    setIsPaymentOpen(true);
  };

  return (
    <div className="pos-customer-page">
      <div className="pos-customer-orders-summary">
        <div className="pos-customer-identity">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={displayName}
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
            {getInitials(displayName)}
          </span>
          <div>
            <h2>{displayName}</h2>
            <p>
              {phone || "Order history for this customer"}
              {customer?.email ? ` · ${customer.email}` : ""}
            </p>
            {address ? <p>{address}</p> : null}
          </div>
        </div>
        <div className="pos-customer-orders-summary-side">
          <div className="pos-customer-orders-totals">
            <span>
              Paid <strong>{formatPosPrice(summary?.paid_amount ?? 0)}</strong>
            </span>
            <span>
              Pending <strong>{formatPosPrice(pendingAmount)}</strong>
            </span>
          </div>
          <button
            type="button"
            className="pos-customer-edit-btn"
            onClick={() => openPayment()}
            disabled={!storeId || pendingAmount <= 0}
          >
            <LuPencil size={14} />
            <span>Edit</span>
          </button>
        </div>
      </div>

      {!storeId || !customerId ? (
        <div className="pos-state">
          <p>Select a store to view customer orders.</p>
        </div>
      ) : isLoading ? (
        <div className="pos-customer-table-wrap">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="pos-customer-skeleton" />
          ))}
        </div>
      ) : isError ? (
        <div className="pos-state">
          <p>
            Couldn't load customer orders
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
      ) : orders.length === 0 ? (
        <div className="pos-state">
          <p>No orders found for this customer.</p>
        </div>
      ) : (
        <div className="pos-customer-table-wrap">
          <table className="pos-customer-table pos-customer-orders-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Date</th>
                <th>Total</th>
                <th>Paid</th>
                <th>Pending</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>#{shortId(order._id)}</td>
                  <td>{formatDate(order.createdAt)}</td>
                  <td>{formatPosPrice(order.order_total)}</td>
                  <td>{formatPosPrice(order.paid_amount)}</td>
                  <td>{formatPosPrice(order.pending_amount)}</td>
                  <td>
                    <span
                      className={`pos-customer-pay-status pos-customer-pay-status--${order.payment_status || "pending"}`}
                    >
                      {order.payment_status || "pending"}
                    </span>
                  </td>
                  <td>{order.status || "—"}</td>
                  <td>
                    <div className="pos-customer-actions">
                      <button
                        type="button"
                        className="pos-customer-view-btn"
                        onClick={() =>
                          navigate(
                            VENDOR_ROUTES.orderDetails.replace(
                              ":orderId",
                              order._id,
                            ),
                          )
                        }
                      >
                        <LuEye size={14} />
                        <span>View</span>
                      </button>
                      <button
                        type="button"
                        className="pos-customer-edit-btn"
                        onClick={() => openPayment(order._id)}
                        disabled={order.pending_amount <= 0}
                      >
                        <LuPencil size={14} />
                        <span>Edit</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {isPaymentOpen ? (
        <PosCustomerPaymentModal
          storeId={storeId}
          customerId={customerId}
          customerName={displayName}
          customer={customer}
          pendingAmount={pendingAmount}
          orders={orders}
          focusOrderId={paymentOrderId}
          onClose={() => {
            setIsPaymentOpen(false);
            setPaymentOrderId(null);
          }}
          onPaid={() => {
            setIsPaymentOpen(false);
            setPaymentOrderId(null);
            void refetch();
          }}
        />
      ) : null}
    </div>
  );
};

export default CustomerOrders;
