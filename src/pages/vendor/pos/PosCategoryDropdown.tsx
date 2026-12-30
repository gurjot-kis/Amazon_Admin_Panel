import { useEffect, useMemo, useRef, useState } from "react";
import {
  LuCheck,
  LuChevronDown,
  LuLayoutGrid,
  LuSearch,
  LuX,
} from "react-icons/lu";
import { useGetVendorLeafCategoriesQuery } from "../../../features/pos/posCategoryApi";
import type { VendorLeafCategory } from "../../../features/pos/posCategoryTypes";
import { categoryTheme } from "../../../utils/categoryColor";
import { resolvePosImage } from "./posHelpers";

const CATEGORY_PAGE_LIMIT = 10;

interface PosCategoryDropdownProps {
  value: VendorLeafCategory | null;
  onChange: (category: VendorLeafCategory | null) => void;
}

const CategoryIcon = ({
  category,
  fallbackAll = false,
}: {
  category?: VendorLeafCategory | null;
  fallbackAll?: boolean;
}) => {
  const [hasError, setHasError] = useState(false);
  const image = resolvePosImage(category?.category_image);
  const theme = categoryTheme(category?._id || category?.name);

  useEffect(() => {
    setHasError(false);
  }, [image]);

  if (fallbackAll || !category) {
    return (
      <span className="pos-cat-dd-icon pos-cat-dd-icon--all" aria-hidden="true">
        <LuLayoutGrid size={14} />
      </span>
    );
  }

  if (image && !hasError) {
    return (
      <span
        className="pos-cat-dd-icon"
        style={{ background: theme.bg }}
        aria-hidden="true"
      >
        <img
          src={image}
          alt=""
          onError={() => setHasError(true)}
        />
      </span>
    );
  }

  return (
    <span
      className="pos-cat-dd-icon pos-cat-dd-icon--fallback"
      style={{ background: theme.bg, color: theme.text }}
      aria-hidden="true"
    >
      {category.name.trim().charAt(0).toUpperCase() || "C"}
    </span>
  );
};

const PosCategoryDropdown = ({ value, onChange }: PosCategoryDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [categories, setCategories] = useState<VendorLeafCategory[]>([]);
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

  const { data, isLoading, isFetching } = useGetVendorLeafCategoriesQuery(
    {
      page,
      limit: CATEGORY_PAGE_LIMIT,
      search: search || undefined,
    },
    { skip: !isOpen },
  );

  useEffect(() => {
    if (!isOpen || !data?.data) return;

    setCategories((current) => {
      const incoming = data.data.map((category) => ({
        ...category,
        _id: String(category._id),
      }));

      if (page === 1) return incoming;

      const seen = new Set(current.map((category) => category._id));
      return [
        ...current,
        ...incoming.filter((category) => !seen.has(category._id)),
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

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (isOpen) return;
    setSearchInput("");
    setSearch("");
    setPage(1);
    setCategories([]);
  }, [isOpen]);

  const hasNextPage = Boolean(data?.pagination?.hasNextPage);
  const selectedLabel = value?.name ?? "All categories";

  const visibleCategories = useMemo(() => categories, [categories]);

  const openDropdown = () => {
    setIsOpen((open) => {
      const next = !open;
      if (next) {
        setTimeout(() => searchInputRef.current?.focus(), 50);
      }
      return next;
    });
  };

  const handleSelect = (category: VendorLeafCategory | null) => {
    onChange(category);
    setIsOpen(false);
    setSearchInput("");
    setSearch("");
    setPage(1);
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
      className={`pos-cat-dd ${isOpen ? "is-open" : ""}`}
    >
      <span className="pos-cat-dd-label">Category</span>
      <button
        type="button"
        className="pos-cat-dd-trigger"
        onClick={openDropdown}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Filter by category"
      >
        <span className="pos-cat-dd-trigger-value">
          <CategoryIcon category={value} fallbackAll={!value} />
          <span>{selectedLabel}</span>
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
              placeholder="Search category..."
              aria-label="Search category"
            />
            <button
              type="button"
              className="pos-cat-dd-search-clear"
              onClick={() => {
                setSearchInput("");
                searchInputRef.current?.focus();
              }}
              aria-label="Clear category search"
            >
              <LuX size={16} />
            </button>
          </div>

          <div
            ref={listRef}
            className="pos-cat-dd-list"
            onScroll={handleListScroll}
          >
            <button
              type="button"
              className={`pos-cat-dd-item ${!value ? "is-selected" : ""}`}
              onClick={() => handleSelect(null)}
              role="option"
              aria-selected={!value}
            >
              <span className="pos-cat-dd-item-main">
                <CategoryIcon fallbackAll />
                <span>All categories</span>
              </span>
              {!value && (
                <span className="pos-cat-dd-check" aria-hidden="true">
                  <LuCheck size={12} />
                </span>
              )}
            </button>

            {isLoading && visibleCategories.length === 0 ? (
              <div className="pos-cat-dd-state">Loading categories…</div>
            ) : visibleCategories.length === 0 ? (
              <div className="pos-cat-dd-state">
                {search
                  ? `No categories match "${search}".`
                  : "No categories found."}
              </div>
            ) : (
              visibleCategories.map((category) => {
                const isSelected = value?._id === category._id;
                return (
                  <button
                    key={category._id}
                    type="button"
                    className={`pos-cat-dd-item ${isSelected ? "is-selected" : ""}`}
                    onClick={() => handleSelect(category)}
                    role="option"
                    aria-selected={isSelected}
                  >
                    <span className="pos-cat-dd-item-main">
                      <CategoryIcon category={category} />
                      <span>{category.name}</span>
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

            {isFetching && visibleCategories.length > 0 && (
              <div className="pos-cat-dd-state">Loading more…</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PosCategoryDropdown;
