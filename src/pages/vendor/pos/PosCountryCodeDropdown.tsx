import { useEffect, useMemo, useRef, useState } from "react";
import countryCodesRaw from "../../../assets/countryCodes.json";

interface CountryCodeItem {
  flag: string;
  country: string;
  code?: string;
  dial_code: string;
}

const countryCodes = countryCodesRaw as CountryCodeItem[];
const DEFAULT_COUNTRY_CODE = "+91";

interface PosCountryCodeDropdownProps {
  value: string;
  disabled?: boolean;
  onChange: (dialCode: string) => void;
}

const PosCountryCodeDropdown = ({
  value,
  disabled,
  onChange,
}: PosCountryCodeDropdownProps) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const selectedCountry = useMemo(() => {
    return (
      countryCodes.find((item) => item.dial_code === value) ??
      countryCodes.find((item) => item.dial_code === DEFAULT_COUNTRY_CODE) ??
      countryCodes[0]
    );
  }, [value]);

  const filteredCountries = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return countryCodes;
    const digits = query.replace(/^\+/, "");
    return countryCodes.filter((item) => {
      const nameMatch = item.country.toLowerCase().includes(query);
      const codeMatch = item.code?.toLowerCase().includes(query);
      const dialMatch =
        item.dial_code.toLowerCase().includes(query) ||
        (digits.length > 0 && item.dial_code.replace(/^\+/, "").includes(digits));
      return Boolean(nameMatch || codeMatch || dialMatch);
    });
  }, [search]);

  useEffect(() => {
    if (open) searchRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setSearch("");
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="pos-cc-wrapper" ref={containerRef}>
      <button
        type="button"
        id="pos-customer-country"
        className="pos-cc-trigger"
        aria-label="Select country code"
        aria-expanded={open}
        disabled={disabled}
        onClick={() => setOpen((current) => !current)}
      >
        {selectedCountry?.flag ? (
          <img
            src={selectedCountry.flag}
            alt=""
            className="pos-cc-flag"
          />
        ) : null}
        <span>{value || DEFAULT_COUNTRY_CODE}</span>
        <span aria-hidden="true">▾</span>
      </button>

      {open && (
        <div className="pos-cc-dropdown" role="listbox">
          <div className="pos-cc-search-box">
            <input
              ref={searchRef}
              type="text"
              className="pos-cc-search-input"
              placeholder="Search country or +code"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <ul className="pos-cc-list">
            {filteredCountries.length > 0 ? (
              filteredCountries.map((item, index) => {
                const isSelected =
                  item.dial_code === value &&
                  item.country === selectedCountry?.country;
                return (
                  <li key={`${item.code ?? "cc"}-${item.country}-${index}`}>
                    <button
                      type="button"
                      className={`pos-cc-item ${isSelected ? "is-selected" : ""}`}
                      onClick={() => {
                        onChange(item.dial_code);
                        setOpen(false);
                        setSearch("");
                      }}
                    >
                      <img src={item.flag} alt="" className="pos-cc-flag" />
                      <span className="pos-cc-name">{item.country}</span>
                      <span className="pos-cc-dial">{item.dial_code}</span>
                    </button>
                  </li>
                );
              })
            ) : (
              <li className="pos-cc-empty">No matching country found</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default PosCountryCodeDropdown;
