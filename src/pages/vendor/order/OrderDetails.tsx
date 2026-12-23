import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  LuArrowLeft,
  LuPhone,
  LuMapPin,
  LuCalendar,
  LuCreditCard,
  LuClock,
  LuStore,
  LuBox,
  LuShoppingBag,
  LuTruck,
  LuPackage,
} from "react-icons/lu";
import { FiCheckCircle, FiXCircle } from "react-icons/fi";
import {
  useGetOrderByIdQuery,
  useMarkOrderPaidMutation,
  useUpdateOrderStatusMutation,
} from "../../../features/order/orderApi";
import type { OrderStatus } from "../../../features/order/orderTypes";
import { useHeader } from "../../../layout/LayoutContext";
import { ConfirmationModal } from "../../../components/common/ConfirmationModal";
import "../../../styles/order/OrderDetails.css";

const ASSET_URL = import.meta.env.VITE_API_ASSET_URL as string;

const resolveImage = (path?: string | null) => {
  if (!path) return null;
  return path.startsWith("http") ? path : `${ASSET_URL}${path}`;
};

const ORDER_STATUS_CONFIG: Record<
  OrderStatus,
  {
    label: string;
    className: string;
    dot: string;
    icon: React.FC<{ size?: number }>;
  }
> = {
  payment_pending: {
    label: "Payment Pending",
    className: "od-status--amber",
    dot: "#d97706",
    icon: LuClock,
  },
  placed: {
    label: "Placed",
    className: "od-status--blue",
    dot: "#2563eb",
    icon: LuShoppingBag,
  },
  pending: {
    label: "Pending",
    className: "od-status--amber",
    dot: "#d97706",
    icon: LuClock,
  },
  confirmed: {
    label: "Confirmed",
    className: "od-status--indigo",
    dot: "#4f46e5",
    icon: FiCheckCircle,
  },
  packed: {
    label: "Packed",
    className: "od-status--purple",
    dot: "#9333ea",
    icon: LuPackage,
  },
  shipped: {
    label: "Shipped",
    className: "od-status--cyan",
    dot: "#0891b2",
    icon: LuTruck,
  },
  delivered: {
    label: "Delivered",
    className: "od-status--green",
    dot: "#16a34a",
    icon: FiCheckCircle,
  },
  cancelled: {
    label: "Cancelled",
    className: "od-status--rose",
    dot: "#e11d48",
    icon: FiXCircle,
  },
};

const DELIVERY_STEPS: OrderStatus[] = [
  "placed",
  "confirmed",
  "packed",
  "shipped",
  "delivered",
];

const PICKUP_STEPS: OrderStatus[] = [
  "pending",
  "confirmed",
  "packed",
  "delivered",
];

const fmt = (n: number, currency = "INR") =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(n);

const formatDateTime = (iso?: string | null) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatPickupTime = (iso: string) =>
  new Date(iso).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });

const formatPickupDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const OrderDetails: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const { setHeaderConfig } = useHeader();

  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);

  const { data, isLoading, isError, error } = useGetOrderByIdQuery(
    orderId ?? "",
    { skip: !orderId },
  );

  const [updateOrderStatus, { isLoading: isUpdating }] =
    useUpdateOrderStatusMutation();
  const [markOrderPaid, { isLoading: isMarking }] = useMarkOrderPaidMutation();

  const order = data?.data;

  useEffect(() => {
    setHeaderConfig({
      title: order
        ? `Order #${order._id.slice(-8).toUpperCase()}`
        : "Order Details",
      subtitle:
        "Review order items, customer destination, and processing steps",
    });
  }, [setHeaderConfig, order]);

  const isPickup = order?.order_type?.trim().toLowerCase() === "pickup";
  const isCancelled = order?.status === "cancelled";
  const isPaid = order?.paymentReceived === 1;
  const isPayAtStore = order?.paymentMethod === "PAY_AT_STORE";
  const needsPayment = Boolean(isPayAtStore && !isPaid);

  const handleStatusChange = async (nextStatus: OrderStatus) => {
    if (!orderId) return;

    try {
      if (nextStatus === "delivered" && needsPayment) {
        await markOrderPaid(orderId).unwrap();
      }
      await updateOrderStatus({ orderId, status: nextStatus }).unwrap();
      toast.success("Order status updated", {
        description:
          nextStatus === "delivered" && needsPayment
            ? "Payment marked as paid and order marked as Delivered."
            : `Order is now marked as ${ORDER_STATUS_CONFIG[nextStatus]?.label ?? nextStatus}.`,
      });
      if (nextStatus === "cancelled") {
        setIsCancelModalOpen(false);
      }
    } catch (err: any) {
      toast.error("Failed to update status", {
        description: err?.data?.message || "Could not complete operation.",
      });
    }
  };

  const handleConfirmCancel = async () => {
    await handleStatusChange("cancelled");
  };

  if (isLoading) {
    return (
      <div className="od-state">
        <div className="od-spinner" />
        <p>Loading order details…</p>
      </div>
    );
  }

  if (isError || !order) {
    return (
      <div className="od-state od-state--error">
        <LuBox size={40} />
        <h3>Unable to load order</h3>
        <p>{(error as any)?.data?.message || "Order not found."}</p>
        <button
          type="button"
          className="od-back-btn"
          onClick={() => navigate(-1)}
        >
          <LuArrowLeft size={15} /> Go Back
        </button>
      </div>
    );
  }

  const canShowDelivered =
    order.status === "shipped" || (isPickup && order.status === "packed");

  const steps = isPickup ? PICKUP_STEPS : DELIVERY_STEPS;
  const currentStepIdx = steps.indexOf(order.status);

  const statusCfg = ORDER_STATUS_CONFIG[order.status] || {
    label: order.status,
    className: "od-status--gray",
    dot: "#64748b",
    icon: LuBox,
  };
  const StatusIcon = statusCfg.icon;

  const breakdown = order.billBreakdown;
  const itemsSubtotal = breakdown?.items_total ?? order.grandTotal ?? 0;
  const finalGrandTotal = breakdown?.grandTotal ?? order.grandTotal ?? 0;

  return (
    <div className="od-page">
      {/* ── Top Bar ── */}
      <div className="od-header-bar">
        <button
          type="button"
          className="od-back-btn"
          onClick={() => navigate(-1)}
        >
          <LuArrowLeft size={16} /> Back to Orders
        </button>

        <div className="od-header-actions">
          <span
            className={`od-type-badge ${isPickup ? "is-pickup" : "is-delivery"}`}
          >
            {isPickup ? <LuShoppingBag size={14} /> : <LuTruck size={14} />}
            {isPickup ? "Pickup" : "Delivery"}
          </span>

          <span className={`od-status-badge ${statusCfg.className}`}>
            <StatusIcon size={14} />
            <span>{statusCfg.label}</span>
          </span>

          {(order.status === "placed" || order.status === "pending") && (
            <button
              type="button"
              className="od-action-btn od-action-btn--primary"
              disabled={isUpdating || isMarking}
              onClick={() => handleStatusChange("confirmed")}
            >
              <FiCheckCircle size={15} />
              <span>Confirm Order</span>
            </button>
          )}

          {order.status === "confirmed" && (
            <button
              type="button"
              className="od-action-btn od-action-btn--primary"
              disabled={isUpdating || isMarking}
              onClick={() => handleStatusChange("packed")}
            >
              <LuPackage size={15} />
              <span>Mark Packed</span>
            </button>
          )}

          {!isPickup && order.status === "packed" && (
            <button
              type="button"
              className="od-action-btn od-action-btn--primary"
              disabled={isUpdating || isMarking}
              onClick={() => handleStatusChange("shipped")}
            >
              <LuTruck size={15} />
              <span>Ship Order</span>
            </button>
          )}

          {canShowDelivered && (
            <button
              type="button"
              className="od-action-btn od-action-btn--success"
              disabled={isUpdating || isMarking}
              onClick={() => handleStatusChange("delivered")}
            >
              <FiCheckCircle size={15} />
              <span>{isMarking ? "Marking Paid..." : "Mark Delivered"}</span>
            </button>
          )}

          {!isCancelled && order.status !== "delivered" && (
            <button
              type="button"
              className="od-action-btn od-action-btn--danger"
              disabled={isUpdating || isMarking}
              onClick={() => setIsCancelModalOpen(true)}
            >
              <FiXCircle size={15} />
              <span>Cancel</span>
            </button>
          )}
        </div>
      </div>

      {/* ── Premium Customer Pickup Card ── */}
      {isPickup && (
        <div className="od-pickup-card">
          <div className="od-pickup-left">
            <div className="od-pickup-icon">
              <LuShoppingBag size={22} />
            </div>
            <div className="od-pickup-info">
              <div className="od-pickup-kicker">
                <span className="od-pickup-dot" />
                <span>Self-Pickup Scheduled</span>
              </div>
              <h3 className="od-pickup-heading">Customer Pickup Window</h3>
              <p className="od-pickup-subtext">
                {order.pickup_at
                  ? "Prepare the order neatly before the scheduled pickup slot."
                  : "Pickup time has not been specified by the customer."}
              </p>
            </div>
          </div>

          <div className="od-pickup-right">
            <div className="od-pickup-slot">
              <span className="od-pickup-slot-label">
                <LuClock size={12} /> Pickup Time
              </span>
              <strong className="od-pickup-time">
                {order.pickup_at
                  ? formatPickupTime(order.pickup_at)
                  : "Not Set"}
              </strong>
              {order.pickup_at && (
                <span className="od-pickup-date">
                  <LuCalendar size={12} /> {formatPickupDate(order.pickup_at)}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Progress Pipeline Tracker ── */}
      <div className="od-card od-tracker-card">
        <div className="od-tracker-meta">
          <span className="od-tracker-id">
            Order Reference: <strong>#{order._id.toUpperCase()}</strong>
          </span>
          <span className="od-tracker-date">
            <LuCalendar size={13} /> Placed on {formatDateTime(order.createdAt)}
          </span>
        </div>

        {isCancelled ? (
          <div className="od-cancelled-banner">
            <FiXCircle size={18} />
            <div>
              <strong>Order has been cancelled</strong>
              <p>Fulfillment terminated and inventory restored to catalog.</p>
            </div>
          </div>
        ) : (
          <div className="od-stepper">
            {steps.map((step, idx) => {
              const isCompleted = currentStepIdx >= idx;
              const isCurrent = currentStepIdx === idx;
              const StepIcon = ORDER_STATUS_CONFIG[step]?.icon || LuBox;

              return (
                <div
                  key={step}
                  className={`od-step ${isCompleted ? "is-completed" : ""} ${isCurrent ? "is-current" : ""}`}
                >
                  <div className="od-step-node">
                    <StepIcon size={14} />
                  </div>
                  <span className="od-step-title">
                    {ORDER_STATUS_CONFIG[step]?.label ?? step}
                  </span>
                  {idx < steps.length - 1 && <div className="od-step-bar" />}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Main 2-Column Content ── */}
      <div className="od-main-grid">
        {/* Left Column: Order Items */}
        <div className="od-left-col">
          <div className="od-card">
            <div className="od-card-header">
              <div className="od-card-title-group">
                <LuBox size={16} />
                <h3 className="od-card-title">Purchased Items</h3>
              </div>
              <span className="od-badge-count">
                {order.totalItems} Items Total
              </span>
            </div>

            <div className="od-items-list">
              {order.items.map((item, i) => (
                <div
                  key={item.variant_id ?? `${item.product_id}-${i}`}
                  className="od-item-row"
                >
                  <div className="od-item-img-frame">
                    {item.mainImage ? (
                      <img
                        src={resolveImage(item.mainImage) || undefined}
                        alt={item.name}
                        className="od-item-img"
                        onError={(e) =>
                          (e.currentTarget.style.display = "none")
                        }
                      />
                    ) : (
                      <div className="od-item-img-placeholder">
                        <LuBox size={16} />
                      </div>
                    )}
                  </div>

                  <div className="od-item-content">
                    <h4 className="od-item-name">{item.name}</h4>

                    {item.variant && (
                      <div className="od-variant-tags">
                        <span className="od-sku-chip">{item.variant.sku}</span>
                        {item.variant.options.map((opt) => (
                          <span key={opt.name} className="od-option-chip">
                            {opt.name}: <strong>{opt.value}</strong>
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="od-item-price-line">
                      <span className="od-unit-price">
                        {fmt(item.sellingPrice, item.currency)}
                      </span>
                      {item.price > item.sellingPrice && (
                        <span className="od-strike-price">
                          {fmt(item.price, item.currency)}
                        </span>
                      )}
                      <span className="od-qty">× {item.quantity}</span>
                    </div>
                  </div>

                  <div className="od-item-total">
                    {fmt(item.itemTotal, item.currency)}
                  </div>
                </div>
              ))}
            </div>

            {/* Financial & Bill Breakdown Summary */}
            <div className="od-summary-section">
              {breakdown && breakdown.price_total > breakdown.items_total && (
                <div className="od-summary-row">
                  <span>MRP Total</span>
                  <span>{fmt(breakdown.price_total)}</span>
                </div>
              )}

              <div className="od-summary-row">
                <span>Items Subtotal ({order.totalItems} items)</span>
                <span>{fmt(itemsSubtotal)}</span>
              </div>

              {breakdown && breakdown.discount > 0 && (
                <div className="od-summary-row od-summary-row--discount">
                  <span>Item Discount</span>
                  <span>−{fmt(breakdown.discount)}</span>
                </div>
              )}

              {breakdown?.coupon?.applied && breakdown.coupon.discount > 0 && (
                <div className="od-summary-row od-summary-row--discount">
                  <span>
                    Coupon Discount
                    {breakdown.coupon.code ? ` (${breakdown.coupon.code})` : ""}
                  </span>
                  <span>−{fmt(breakdown.coupon.discount)}</span>
                </div>
              )}

              {breakdown && breakdown.handling_charge > 0 && (
                <div className="od-summary-row">
                  <span>Handling Charge</span>
                  <span>{fmt(breakdown.handling_charge)}</span>
                </div>
              )}

              {breakdown && breakdown.small_cart_charge > 0 && (
                <div className="od-summary-row">
                  <span>Small Cart Charge</span>
                  <span>{fmt(breakdown.small_cart_charge)}</span>
                </div>
              )}

              {!isPickup && (
                <div className="od-summary-row">
                  <span>Delivery Charge</span>
                  {breakdown?.delivery_waived || !breakdown?.delivery_charge ? (
                    <span className="od-free-chip">Free</span>
                  ) : (
                    <span>{fmt(breakdown.delivery_charge)}</span>
                  )}
                </div>
              )}

              <div className="od-summary-divider" />
              <div className="od-summary-row od-summary-total">
                <span>Grand Total</span>
                <span className="od-grand-price">{fmt(finalGrandTotal)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Cards */}
        <div className="od-right-col">
          {/* Store Origin Card */}
          <div className="od-card">
            <div className="od-card-header">
              <div className="od-card-title-group">
                <LuStore size={16} />
                <h3 className="od-card-title">Fulfilling Store</h3>
              </div>
            </div>
            <div className="od-store-body">
              {order.store?.logo ? (
                <img
                  src={resolveImage(order.store.logo) || undefined}
                  alt={order.store.name}
                  className="od-store-logo"
                  onError={(e) => (e.currentTarget.style.display = "none")}
                />
              ) : (
                <div className="od-store-avatar">
                  {order.store?.name?.[0]?.toUpperCase() ?? "S"}
                </div>
              )}
              <div className="od-store-info">
                <span className="od-store-name">
                  {order.store?.name ?? "—"}
                </span>
                <span className="od-store-id">ID: {order.store?._id}</span>
              </div>
            </div>
          </div>

          {/* Customer & Shipping Destination */}
          <div className="od-card">
            <div className="od-card-header">
              <div className="od-card-title-group">
                <LuMapPin size={16} />
                <h3 className="od-card-title">
                  {isPickup ? "Customer Details" : "Customer Destination"}
                </h3>
              </div>
            </div>
            <div className="od-address-body">
              <h4 className="od-recipient-name">
                {order.shippingAddress?.fullName || "—"}
              </h4>
              <div className="od-address-text">
                <p>{order.shippingAddress?.addressLine1}</p>
                {order.shippingAddress?.addressLine2 && (
                  <p>{order.shippingAddress.addressLine2}</p>
                )}
                {order.shippingAddress?.landmark && (
                  <p className="od-landmark">
                    Landmark: {order.shippingAddress.landmark}
                  </p>
                )}
                <p>
                  {order.shippingAddress?.city}, {order.shippingAddress?.state}{" "}
                  - <strong>{order.shippingAddress?.pincode}</strong>
                </p>
                <p>{order.shippingAddress?.country}</p>
              </div>

              {order.shippingAddress?.phone && (
                <a
                  href={`tel:${order.shippingAddress.phone}`}
                  className="od-contact-pill"
                >
                  <LuPhone size={13} /> {order.shippingAddress.phone}
                </a>
              )}
            </div>
          </div>

          {/* Payment Information */}
          <div className="od-card">
            <div className="od-card-header">
              <div className="od-card-title-group">
                <LuCreditCard size={16} />
                <h3 className="od-card-title">Payment Info</h3>
              </div>
            </div>
            <div className="od-payment-body">
              <div className="od-payment-row">
                <span className="od-label">Payment Method</span>
                <span className="od-method-tag">{order.paymentMethod}</span>
              </div>
              <div className="od-payment-row">
                <span className="od-label">Payment Status</span>
                <span
                  className={`od-payment-chip ${isPaid ? "is-paid" : "is-pending"}`}
                >
                  <span className="od-dot" />
                  {isPaid
                    ? "Received / Settled"
                    : isPayAtStore
                      ? "Pay at Store"
                      : "Pending"}
                </span>
              </div>
              <div className="od-payment-row">
                <span className="od-label">Last Updated</span>
                <span className="od-value">
                  {formatDateTime(order.updatedAt)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Cancel Confirmation Modal ── */}
      <ConfirmationModal
        isOpen={isCancelModalOpen}
        onClose={() => setIsCancelModalOpen(false)}
        onConfirm={handleConfirmCancel}
        title="Cancel this order?"
        message="This will release reserved inventory and refund any received payments. This cannot be undone."
        confirmText="Yes, Cancel Order"
        cancelText="Keep Order"
        loadingText="Cancelling..."
        isLoading={isUpdating}
        variant="danger"
      />
    </div>
  );
};

export default OrderDetails;
