import { useMemo, useState } from "react";
import { toDateTimeLocalValue } from "./posHelpers";

interface PosCheckoutModalProps {
  isPlacing: boolean;
  onClose: () => void;
  onCash: () => void;
  onPickup: (pickupLocalValue: string) => void;
}

const PosCheckoutModal = ({
  isPlacing,
  onClose,
  onCash,
  onPickup,
}: PosCheckoutModalProps) => {
  const [step, setStep] = useState<"options" | "pickup">("options");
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

  return (
    <div
      className="pos-modal-backdrop"
      onClick={() => {
        if (!isPlacing) onClose();
      }}
      role="presentation"
    >
      <div
        className="pos-modal pos-checkout-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pos-checkout-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pos-modal-header">
          <h2 id="pos-checkout-title">
            {step === "pickup" ? "Pickup" : "Select Option"}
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
          </div>
        ) : (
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
        )}
      </div>
    </div>
  );
};

export default PosCheckoutModal;
