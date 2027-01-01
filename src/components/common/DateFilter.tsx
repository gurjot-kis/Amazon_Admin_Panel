import { useEffect, useRef, useState } from "react";
import { DatePickerInput } from "./DatePickerInput";
import "../../styles/DateFilter.css";

export type DatePreset = "all" | "today" | "yesterday" | "custom";

export interface DateFilterValue {
  preset: DatePreset;
  from: string; // YYYY-MM-DD, custom only
  to: string; // YYYY-MM-DD, custom only
}

export const EMPTY_DATE_FILTER: DateFilterValue = {
  preset: "all",
  from: "",
  to: "",
};

const pad = (n: number) => String(n).padStart(2, "0");

// Backend expects dd-mm-yyyy
const toApiDate = (ymd: string) => ymd.split("-").reverse().join("-");

const daysAgo = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return `${pad(d.getDate())}-${pad(d.getMonth() + 1)}-${d.getFullYear()}`;
};

export const toDateParams = ({ preset, from, to }: DateFilterValue) => {
  if (preset === "today") return { date: daysAgo(0) };
  if (preset === "yesterday") return { date: daysAgo(1) };
  if (preset !== "custom" || !from) return {};
  if (!to || to === from) return { date: toApiDate(from) };
  return { from_date: toApiDate(from), to_date: toApiDate(to) };
};

const LABELS: Record<DatePreset, string> = {
  all: "All dates",
  today: "Today",
  yesterday: "Yesterday",
  custom: "Custom",
};

export const DateFilter = ({
  value,
  onChange,
}: {
  value: DateFilterValue;
  onChange: (v: DateFilterValue) => void;
}) => {
  const [open, setOpen] = useState(false);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const select = (preset: DatePreset) => {
    if (preset === "custom") {
      // start from what is applied; nothing is fetched until Apply
      setFrom(value.from);
      setTo(value.to);
      setOpen((v) => !v);
      return;
    }
    setOpen(false);
    onChange({ preset, from: "", to: "" });
  };

  const apply = () => {
    onChange({ preset: "custom", from, to });
    setOpen(false);
  };

  const customLabel =
    value.preset === "custom"
      ? [value.from, value.to !== value.from ? value.to : ""]
          .filter(Boolean)
          .map(toApiDate)
          .join(" to ")
      : LABELS.custom;

  return (
    <div className="df-wrap" ref={ref}>
      <div className="df-buttons">
        {(Object.keys(LABELS) as DatePreset[]).map((p) => (
          <button
            key={p}
            type="button"
            className={`df-btn ${value.preset === p ? "is-active" : ""}`}
            aria-pressed={value.preset === p}
            onClick={() => select(p)}
          >
            {p === "custom" ? customLabel : LABELS[p]}
          </button>
        ))}
      </div>

      {open && (
        <div className="df-panel">
          <label>Start date</label>
          <DatePickerInput
            value={from}
            onChange={(v) => {
              setFrom(v);
              if (!v || (to && to < v)) setTo("");
            }}
          />
          <label>End date (optional)</label>
          <DatePickerInput
            value={to}
            onChange={setTo}
            minDate={from}
            disabled={!from}
            placeholder="Same day"
          />
          <div className="df-actions">
            <button
              type="button"
              className="df-btn"
              onClick={() => setOpen(false)}
            >
              Cancel
            </button>
            <button
              type="button"
              className="df-btn is-active"
              onClick={apply}
              disabled={!from}
            >
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
