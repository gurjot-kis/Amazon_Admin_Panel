import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import {
  useAddPosCustomerMutation,
  useUpdatePosCustomerMutation,
} from "../../../features/pos/posCustomerApi";
import type { PosCustomer } from "../../../features/pos/posCustomerTypes";
import PosCountryCodeDropdown from "./PosCountryCodeDropdown";
import { resolvePosImage } from "./posHelpers";

interface PosCustomerFormModalProps {
  storeId: string;
  storeName?: string;
  customer?: PosCustomer | null;
  onClose: () => void;
  onSaved: () => void;
}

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

const PosCustomerFormModal = ({
  storeId,
  storeName,
  customer,
  onClose,
  onSaved,
}: PosCustomerFormModalProps) => {
  const isEdit = Boolean(customer);
  const [addPosCustomer, { isLoading: isAdding }] = useAddPosCustomerMutation();
  const [updatePosCustomer, { isLoading: isUpdating }] =
    useUpdatePosCustomerMutation();
  const isLoading = isAdding || isUpdating;

  const [name, setName] = useState(customer?.name ?? "");
  const [email, setEmail] = useState(customer?.email ?? "");
  const [phone, setPhone] = useState(customer?.phone ?? "");
  const [countryCode, setCountryCode] = useState(
    customer?.countryCode || "+91",
  );
  const [addressLine1, setAddressLine1] = useState(
    customer?.address?.addressLine1 ?? "",
  );
  const [profilePicture, setProfilePicture] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    resolvePosImage(customer?.profilePicture),
  );

  useEffect(() => {
    if (!profilePicture) {
      setPreviewUrl(resolvePosImage(customer?.profilePicture));
      return;
    }
    const url = URL.createObjectURL(profilePicture);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [profilePicture, customer?.profilePicture]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!storeId) {
      toast.error("Store required", {
        description: "Select a store before saving a customer.",
      });
      return;
    }
    if (!phone.trim() || !countryCode.trim()) {
      toast.error("Missing details", {
        description: "Phone and country code are required.",
      });
      return;
    }

    const formData = new FormData();
    formData.append("store_id", storeId);
    formData.append("name", name.trim());
    formData.append("email", email.trim());
    formData.append("phone", phone.trim());
    formData.append("countryCode", countryCode.trim());
    formData.append("addressLine1", addressLine1.trim());
    if (profilePicture) {
      formData.append("profilePicture", profilePicture);
    }

    try {
      if (isEdit && customer) {
        const response = await updatePosCustomer({
          customerId: customer._id,
          body: formData,
        }).unwrap();
        toast.success(response.message || "Customer updated successfully", {
          description: response.data.name || phone.trim(),
        });
      } else {
        const response = await addPosCustomer(formData).unwrap();
        toast.success(response.message || "Customer added successfully", {
          description: response.data.name || phone.trim(),
        });
      }
      onSaved();
    } catch (err) {
      toast.error(isEdit ? "Could not update customer" : "Could not add customer", {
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
        className="pos-modal pos-customer-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pos-customer-form-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="pos-modal-header">
          <h2 id="pos-customer-form-title">
            {isEdit ? "Update customer" : "Add new customer"}
          </h2>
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
        {storeName ? (
          <p className="pos-modal-subtitle">Store: {storeName}</p>
        ) : null}

        <form className="pos-customer-form" onSubmit={handleSubmit}>
          <label className="pos-customer-label" htmlFor="pos-customer-name">
            Name
          </label>
          <input
            id="pos-customer-name"
            className="pos-customer-input"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Customer name"
            disabled={isLoading}
          />

          <label className="pos-customer-label" htmlFor="pos-customer-email">
            Email
          </label>
          <input
            id="pos-customer-email"
            className="pos-customer-input"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="customer@example.com"
            disabled={isLoading}
          />

          <div className="pos-customer-phone-row">
            <div>
              <label
                className="pos-customer-label"
                htmlFor="pos-customer-country"
              >
                Country code
              </label>
              <PosCountryCodeDropdown
                value={countryCode}
                disabled={isLoading}
                onChange={setCountryCode}
              />
            </div>
            <div>
              <label className="pos-customer-label" htmlFor="pos-customer-phone">
                Phone
              </label>
              <input
                id="pos-customer-phone"
                className="pos-customer-input"
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="9780007922"
                required
                disabled={isLoading}
              />
            </div>
          </div>

          <label className="pos-customer-label" htmlFor="pos-customer-address">
            Address
          </label>
          <input
            id="pos-customer-address"
            className="pos-customer-input"
            type="text"
            value={addressLine1}
            onChange={(event) => setAddressLine1(event.target.value)}
            placeholder="Sector 116 Mohali"
            disabled={isLoading}
          />

          <label className="pos-customer-label" htmlFor="pos-customer-picture">
            Profile picture
          </label>
          <div className="pos-customer-file-row">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="Profile preview"
                className="pos-customer-preview"
              />
            ) : (
              <span className="pos-customer-preview pos-customer-preview--empty">
                Photo
              </span>
            )}
            <input
              id="pos-customer-picture"
              className="pos-customer-file"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
              onChange={(event) =>
                setProfilePicture(event.target.files?.[0] ?? null)
              }
              disabled={isLoading}
            />
          </div>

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
              {isLoading
                ? isEdit
                  ? "Updating…"
                  : "Adding…"
                : isEdit
                  ? "Update customer"
                  : "Add customer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PosCustomerFormModal;
