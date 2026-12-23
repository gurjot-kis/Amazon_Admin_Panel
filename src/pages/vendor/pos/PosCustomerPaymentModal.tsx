import { useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { useApplyPosCustomerPaymentMutation } from "../../../features/pos/posCustomerApi";
import type {
  PosCustomer,
  PosCustomerOrder,
} from "../../../features/pos/posCustomerTypes";
import { formatPosPrice, resolvePosImage } from "./posHelpers";

interface PosCustomerPaymentModalProps {
  storeId: string;
  customerId: string;
  customerName: string;
  customer?: PosCustomer | null;
  pendingAmount: number;
  orders: PosCustomerOrder[];
  focusOrderId?: string | null;
  onClose: () => void;
  onPaid: () => void;
}

const roundMoney = (value: number) =>
  Math.round((Number(value) || 0) * 100) / 100;

const parseAmount = (value: string) => {
  if (!value.trim()) return 0;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? roundMoney(parsed) : NaN;
};

const shortId = (value: string) =>
  value.length > 8 ? value.slice(-8).toUpperCase() : value.toUpperCase();

const getErrorMessage = (err: unknown, fallback: string) => {
  if (
    err &&
    typeof err === "object" &&
    "data" in err &&
    err.data &&
    typeof err.data === "object" &&
    "message" in err.data &&
    typeof err.data.message === "string"
  ) {
    return err.data.message;
  }
  return fallback;
};

const getInitials = (name?: string) => {
  const parts = (name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "C";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return `${parts[0].charAt(0)}${parts[parts.length - 1].charAt(0)}`.toUpperCase();
};

const PosCustomerPaymentModal = ({
  storeId,
  customerId,
  customerName,
  customer,
  pendingAmount,
  orders,
  focusOrderId,
  onClose,
  onPaid,
}: PosCustomerPaymentModalProps) => {
  const [applyPayment, { isLoading }] = useApplyPosCustomerPaymentMutation();
  const pendingOrders = useMemo(
    () => orders.filter((order) => order.pending_amount > 0),
    [orders],
  );

  const focusedOrder = pendingOrders.find((order) => order._id === focusOrderId);
  const [amountInput, setAmountInput] = useState(
    focusedOrder ? String(focusedOrder.pending_amount) : "",
  );
  const [allocations, setAllocations] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    if (focusedOrder) initial[focusedOrder._id] = String(focusedOrder.pending_amount);
    return initial;
  });
  const [formError, setFormError] = useState("");

  const paidAmount = parseAmount(amountInput);
  const allocatedTotal = roundMoney(
    pendingOrders.reduce((sum, order) => {
      const value = parseAmount(allocations[order._id] ?? "");
      return sum + (Number.isFinite(value) ? value : 0);
    }, 0),
  );
  const remainingToAllocate = Number.isFinite(paidAmount)
    ? roundMoney(paidAmount - allocatedTotal)
    : 0;

  const imageSrc = resolvePosImage(customer?.profilePicture);
  const displayName = customer?.name || customerName;
  const phone = [customer?.countryCode, customer?.phone]
    .filter(Boolean)
    .join(" ");

  const setOrderAmount = (orderId: string, value: string) => {
    setFormError("");
    setAllocations((current) => ({ ...current, [orderId]: value }));
  };

  const fillOrder = (order: PosCustomerOrder) => {
    const current = parseAmount(allocations[order._id] ?? "");
    const already = Number.isFinite(current) ? current : 0;
    const others = roundMoney(allocatedTotal - already);
    const available = Number.isFinite(paidAmount)
      ? Math.max(0, roundMoney(paidAmount - others))
      : order.pending_amount;
    const next =
      Number.isFinite(paidAmount) && paidAmount > 0
        ? Math.min(order.pending_amount, Math.max(0, available))
        : order.pending_amount;
    setOrderAmount(order._id, next > 0 ? String(next) : "");
  };

  const validate = () => {
    if (!Number.isFinite(paidAmount) || paidAmount <= 0) {
      return "Enter the cash amount paid by the customer.";
    }
    if (paidAmount > pendingAmount) {
      return "Paid amount cannot exceed the customer's outstanding balance.";
    }

    const selected = pendingOrders
      .map((order) => ({
        order,
        amount: parseAmount(allocations[order._id] ?? ""),
      }))
      .filter((line) => line.amount !== 0 || (allocations[line.order._id] ?? "").trim());

    if (selected.length === 0) {
      return "Adjust the payment against one or more orders.";
    }

    for (const line of selected) {
      if (!Number.isFinite(line.amount) || line.amount <= 0) {
        return `Enter a valid amount for order #${shortId(line.order._id)}.`;
      }
      if (line.amount > line.order.pending_amount) {
        return `Amount for order #${shortId(line.order._id)} cannot exceed pending ${formatPosPrice(line.order.pending_amount)}.`;
      }
    }

    if (allocatedTotal > paidAmount) {
      return "Total adjusted amount cannot exceed the amount paid by the customer.";
    }
    if (allocatedTotal !== paidAmount) {
      return "Adjust the full paid amount across the selected orders.";
    }
    return "";
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const error = validate();
    if (error) {
      setFormError(error);
      toast.error("Could not apply payment", { description: error });
      return;
    }

    const selectedOrders = pendingOrders
      .map((order) => ({
        order_id: order._id,
        amount: parseAmount(allocations[order._id] ?? ""),
      }))
      .filter((line) => line.amount > 0);

    try {
      const response = await applyPayment({
        customerId,
        store_id: storeId,
        amount: paidAmount,
        method: "COD",
        orders: selectedOrders,
      }).unwrap();
      toast.success(response.message || "Payment applied successfully", {
        description: `Pending ${formatPosPrice(response.data.pending_amount)}`,
      });
      onPaid();
    } catch (err) {
      toast.error("Could not apply payment", {
        description: getErrorMessage(err, "Please try again."),
      });
    }
  };

  return (
    <div
      className="pos-modal-backdrop"
      onClick={() => {
        if (!isLoading) onClose();
      }}
      role="presentation"
    >
      <div
        className="pos-modal pos-customer-modal pos-payment-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pos-payment-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="pos-modal-header">
          <h2 id="pos-payment-title">Collect payment</h2>
          <button
            type="button"
            className="pos-modal-close"
            onClick={onClose}
            disabled={isLoading}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="pos-payment-customer">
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
            <strong>{displayName}</strong>
            <p>
              {phone || "—"}
              {customer?.email ? ` · ${customer.email}` : ""}
            </p>
            <p>
              Outstanding <strong>{formatPosPrice(pendingAmount)}</strong>
            </p>
          </div>
        </div>

        {pendingOrders.length === 0 ? (
          <p className="pos-modal-status">This customer has no pending balance.</p>
        ) : (
          <form className="pos-payment-form" onSubmit={handleSubmit}>
            <label className="pos-customer-label" htmlFor="pos-payment-amount">
              Amount paid (Cash)
            </label>
            <input
              id="pos-payment-amount"
              className="pos-customer-input"
              type="number"
              min="0.01"
              step="0.01"
              inputMode="decimal"
              value={amountInput}
              onChange={(event) => {
                setFormError("");
                setAmountInput(event.target.value);
              }}
              placeholder="4000"
              disabled={isLoading}
            />

            <div className="pos-payment-orders">
              <div className="pos-payment-orders-head">
                <span>Adjust against orders</span>
                <span>
                  Allocated {formatPosPrice(allocatedTotal)}
                  {Number.isFinite(paidAmount) && paidAmount > 0
                    ? ` · Remaining ${formatPosPrice(Math.max(0, remainingToAllocate))}`
                    : ""}
                </span>
              </div>
              {pendingOrders.map((order) => {
                const value = allocations[order._id] ?? "";
                const parsed = parseAmount(value);
                const overPending =
                  Number.isFinite(parsed) && parsed > order.pending_amount;
                return (
                  <div
                    key={order._id}
                    className={`pos-payment-order ${focusOrderId === order._id ? "is-focus" : ""}`}
                  >
                    <div>
                      <strong>#{shortId(order._id)}</strong>
                      <span>
                        Pending {formatPosPrice(order.pending_amount)} · Paid{" "}
                        {formatPosPrice(order.paid_amount)}
                      </span>
                    </div>
                    <div className="pos-payment-order-input">
                      <input
                        className={`pos-customer-input ${overPending ? "is-invalid" : ""}`}
                        type="number"
                        min="0"
                        max={order.pending_amount}
                        step="0.01"
                        inputMode="decimal"
                        value={value}
                        onChange={(event) =>
                          setOrderAmount(order._id, event.target.value)
                        }
                        placeholder="0"
                        disabled={isLoading}
                        aria-label={`Amount for order ${shortId(order._id)}`}
                      />
                      <button
                        type="button"
                        className="pos-payment-fill-btn"
                        onClick={() => fillOrder(order)}
                        disabled={isLoading}
                      >
                        Max
                      </button>
                    </div>
                    {overPending ? (
                      <p className="pos-payment-error">
                        Cannot exceed pending{" "}
                        {formatPosPrice(order.pending_amount)}.
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>

            {allocatedTotal > paidAmount && Number.isFinite(paidAmount) ? (
              <p className="pos-payment-error">
                Total adjusted amount cannot exceed the amount paid.
              </p>
            ) : null}
            {formError ? <p className="pos-payment-error">{formError}</p> : null}

            <div className="pos-customer-form-actions">
              <button
                type="button"
                className="pos-customer-cancel"
                onClick={onClose}
                disabled={isLoading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="pos-customer-submit"
                disabled={isLoading}
              >
                {isLoading ? "Saving…" : "Apply payment"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default PosCustomerPaymentModal;
