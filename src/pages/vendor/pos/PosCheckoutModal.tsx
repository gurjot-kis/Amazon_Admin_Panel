import { useMemo, useState } from "react";
import type { PosCustomer } from "../../../features/pos/posCustomerTypes";
import PosCustomerSearchDropdown from "./PosCustomerSearchDropdown";
import { formatPosPrice, toDateTimeLocalValue } from "./posHelpers";

interface PosCheckoutModalProps {
  storeId: string;
  orderTotal: number;
  isPlacing: boolean;
  onClose: () => void;
  onCash: () => void;
  onPickup: (pickupLocalValue: string) => void;
  onPartial: (customer: PosCustomer, paidAmount: number) => void;
}

const PosCheckoutModal = ({
  storeId,
  orderTotal,
  isPlacing,
  onClose,
  onCash,
  onPickup,
  onPartial,
}: PosCheckoutModalProps) => {
  const [step, setStep] = useState<"options" | "pickup" | "partial">("options");
  const defaultPickup = useMemo(() => {
    const next = new Date(Date.now() + 30 * 60 * 1000);
    next.setSeconds(0, 0);
    return toDateTimeLocalValue(next);
  }, []);
  const minPickup = useMemo(() => {
    const next = new Date(Date.now() + 60 * 1000);
    next.setSeconds(0, 0);
    return toDateTimeLocalValue(next);
  }, []);
  const maxPickup = useMemo(() => {
    const next = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    return toDateTimeLocalValue(next);
  }, []);
  const [pickupAt, setPickupAt] = useState(defaultPickup);
  const [customer, setCustomer] = useState<PosCustomer | null>(null);
  const [paidAmountInput, setPaidAmountInput] = useState("");
  const [partialError, setPartialError] = useState("");

  const paidAmount = Number(paidAmountInput);
  const pendingAmount =
    Number.isFinite(paidAmount) && paidAmount >= 0
      ? Math.max(0, Math.round((orderTotal - paidAmount) * 100) / 100)
      : orderTotal;

  const submitPartial = () => {
    if (!customer) {
      setPartialError("Select a customer.");
      return;
    }
    if (!paidAmountInput.trim() || !Number.isFinite(paidAmount) || paidAmount < 0) {
      setPartialError("Paid amount must be 0 or more.");
      return;
    }
    if (paidAmount > orderTotal) {
      setPartialError("Paid amount cannot be more than the order total.");
      return;
    }
    setPartialError("");
    onPartial(customer, paidAmount);
  };

  return (
    <div
      className="pos-modal-backdrop"
      onClick={() => {
        if (!isPlacing) onClose();
      }}
      role="presentation"
    >
      <div
        className={`pos-modal pos-checkout-modal ${step === "partial" ? "pos-checkout-modal--partial" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pos-checkout-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pos-modal-header">
          <h2 id="pos-checkout-title">
            {step === "pickup"
              ? "Pickup"
              : step === "partial"
                ? "Partial payment"
                : "Select Option"}
          </h2>
          <button
            type="button"
            className="pos-modal-close"
            onClick={onClose}
            disabled={isPlacing}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        {step === "options" ? (
          <div className="pos-checkout-options">
            <button
              type="button"
              className="pos-checkout-option pos-checkout-option--cash"
              onClick={onCash}
              disabled={isPlacing}
            >
              {isPlacing ? "Placing order…" : "Cash"}
            </button>
            <button
              type="button"
              className="pos-checkout-option pos-checkout-option--pickup"
              onClick={() => setStep("pickup")}
              disabled={isPlacing}
            >
              Pickup
            </button>
            <button
              type="button"
              className="pos-checkout-option pos-checkout-option--online"
              disabled={isPlacing}
            >
              Online
            </button>
            <button
              type="button"
              className="pos-checkout-option pos-checkout-option--partial"
              onClick={() => setStep("partial")}
              disabled={isPlacing}
            >
              Partial payment
            </button>
          </div>
        ) : step === "pickup" ? (
          <form
            className="pos-checkout-pickup"
            onSubmit={(event) => {
              event.preventDefault();
              if (!pickupAt || isPlacing) return;
              onPickup(pickupAt);
            }}
          >
            <label className="pos-checkout-label" htmlFor="pos-pickup-at">
              Date and time
            </label>
            <input
              id="pos-pickup-at"
              className="pos-checkout-input"
              type="datetime-local"
              value={pickupAt}
              min={minPickup}
              max={maxPickup}
              onChange={(event) => setPickupAt(event.target.value)}
              required
              disabled={isPlacing}
            />
            <div className="pos-checkout-actions">
              <button
                type="button"
                className="pos-checkout-back"
                onClick={() => setStep("options")}
                disabled={isPlacing}
              >
                Back
              </button>
              <button
                type="submit"
                className="pos-checkout-place"
                disabled={isPlacing || !pickupAt}
              >
                {isPlacing ? "Placing order…" : "Place order"}
              </button>
            </div>
          </form>
        ) : (
          <form
            className="pos-checkout-pickup"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              if (isPlacing) return;
              submitPartial();
            }}
          >
            <label className="pos-checkout-label">Customer</label>
            <PosCustomerSearchDropdown
              storeId={storeId}
              value={customer}
              disabled={isPlacing}
              onChange={(next) => {
                setCustomer(next);
                setPartialError("");
              }}
            />

            <label className="pos-checkout-label" htmlFor="pos-paid-amount">
              Amount paid (Cash)
            </label>
            <input
              id="pos-paid-amount"
              className="pos-checkout-input"
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              value={paidAmountInput}
              onChange={(event) => {
                setPaidAmountInput(event.target.value);
                setPartialError("");
              }}
              placeholder="20"
              disabled={isPlacing}
            />
            <p className="pos-checkout-partial-summary">
              Order total: {formatPosPrice(orderTotal)}
            </p>
            <p className="pos-checkout-partial-summary">
              Pending: {formatPosPrice(pendingAmount)}
            </p>
            {partialError ? (
              <p className="pos-checkout-error">{partialError}</p>
            ) : null}

            <div className="pos-checkout-actions">
              <button
                type="button"
                className="pos-checkout-back"
                onClick={() => setStep("options")}
                disabled={isPlacing}
              >
                Back
              </button>
              <button
                type="submit"
                className="pos-checkout-place"
                disabled={isPlacing}
              >
                {isPlacing ? "Placing order…" : "Place order"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default PosCheckoutModal;
