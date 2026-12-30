import { useEffect, useMemo, useRef, useState } from "react";
import { LuCheck, LuChevronDown, LuSearch, LuX } from "react-icons/lu";
import { useGetPosCustomersQuery } from "../../../features/pos/posCustomerApi";
import type { PosCustomer } from "../../../features/pos/posCustomerTypes";
import { resolvePosImage } from "./posHelpers";

const CUSTOMER_PAGE_LIMIT = 10;

interface PosCustomerSearchDropdownProps {
  storeId: string;
  value: PosCustomer | null;
  disabled?: boolean;
  onChange: (customer: PosCustomer | null) => void;
}

const customerLabel = (customer: PosCustomer) => {
  const phone = [customer.countryCode, customer.phone].filter(Boolean).join(" ");
  return phone ? `${customer.name || "Customer"} · ${phone}` : customer.name;
};

const PosCustomerSearchDropdown = ({
  storeId,
  value,
  disabled,
  onChange,
}: PosCustomerSearchDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [customers, setCustomers] = useState<PosCustomer[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const { data, isLoading, isFetching } = useGetPosCustomersQuery(
    {
      store_id: storeId,
      page,
      limit: CUSTOMER_PAGE_LIMIT,
      search: search || undefined,
    },
    { skip: !isOpen || !storeId },
  );

  useEffect(() => {
    if (!isOpen || !data?.data) return;
    setCustomers((current) => {
      if (page === 1) return data.data;
      const seen = new Set(current.map((customer) => customer._id));
      return [
        ...current,
        ...data.data.filter((customer) => !seen.has(customer._id)),
      ];
    });
  }, [data, isOpen, page]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen) return;
    setSearchInput("");
    setSearch("");
    setPage(1);
    setCustomers([]);
  }, [isOpen]);

  const hasNextPage = Boolean(data?.pagination?.hasNextPage);
  const visibleCustomers = useMemo(() => customers, [customers]);
  const imageSrc = resolvePosImage(value?.profilePicture);

  const openDropdown = () => {
    if (disabled) return;
    setIsOpen((open) => {
      const next = !open;
      if (next) setTimeout(() => searchInputRef.current?.focus(), 50);
      return next;
    });
  };

  const handleSelect = (customer: PosCustomer) => {
    onChange(customer);
    setIsOpen(false);
  };

  const handleListScroll = () => {
    const list = listRef.current;
    if (!list || isFetching || !hasNextPage) return;
    if (list.scrollTop + list.clientHeight >= list.scrollHeight - 24) {
      setPage((current) => current + 1);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`pos-cat-dd pos-customer-dd ${isOpen ? "is-open" : ""}`}
    >
      <button
        type="button"
        className="pos-cat-dd-trigger"
        onClick={openDropdown}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Select customer"
        disabled={disabled}
      >
        <span className="pos-cat-dd-trigger-value">
          {value ? (
            imageSrc ? (
              <img src={imageSrc} alt="" className="pos-customer-dd-avatar" />
            ) : (
              <span className="pos-cat-dd-icon pos-cat-dd-icon--fallback">
                {(value.name || "C").charAt(0).toUpperCase()}
              </span>
            )
          ) : (
            <span className="pos-cat-dd-icon pos-cat-dd-icon--all">C</span>
          )}
          <span>{value ? customerLabel(value) : "Select customer"}</span>
        </span>
        <LuChevronDown
          size={18}
          className={`pos-cat-dd-chevron ${isOpen ? "is-open" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="pos-cat-dd-panel" role="listbox">
          <div className="pos-cat-dd-search">
            <LuSearch size={16} />
            <input
              ref={searchInputRef}
              type="text"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search name, email, or phone"
              aria-label="Search customers"
            />
            <button
              type="button"
              className="pos-cat-dd-search-clear"
              onClick={() => {
                setSearchInput("");
                searchInputRef.current?.focus();
              }}
              aria-label="Clear customer search"
            >
              <LuX size={16} />
            </button>
          </div>

          <div
            ref={listRef}
            className="pos-cat-dd-list"
            onScroll={handleListScroll}
          >
            {(isLoading || isFetching) && visibleCustomers.length === 0 ? (
              <div className="pos-cat-dd-state">Loading customers…</div>
            ) : visibleCustomers.length === 0 ? (
              <div className="pos-cat-dd-state">
                {search
                  ? `No customers match "${search}".`
                  : "No customers found."}
              </div>
            ) : (
              visibleCustomers.map((customer) => {
                const isSelected = value?._id === customer._id;
                const phone = [customer.countryCode, customer.phone]
                  .filter(Boolean)
                  .join(" ");
                return (
                  <button
                    key={customer._id}
                    type="button"
                    className={`pos-cat-dd-item ${isSelected ? "is-selected" : ""}`}
                    onClick={() => handleSelect(customer)}
                    role="option"
                    aria-selected={isSelected}
                  >
                    <span className="pos-cat-dd-item-main">
                      <span className="pos-cat-dd-icon pos-cat-dd-icon--fallback">
                        {(customer.name || "C").charAt(0).toUpperCase()}
                      </span>
                      <span>
                        {customer.name || "Unnamed customer"}
                        {phone ? ` · ${phone}` : ""}
                      </span>
                    </span>
                    {isSelected && (
                      <span className="pos-cat-dd-check" aria-hidden="true">
                        <LuCheck size={12} />
                      </span>
                    )}
                  </button>
                );
              })
            )}
            {isFetching && visibleCustomers.length > 0 && (
              <div className="pos-cat-dd-state">Loading more…</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PosCustomerSearchDropdown;
