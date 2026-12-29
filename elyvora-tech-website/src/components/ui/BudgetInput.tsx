import { useState } from "react";

// Custom budget entry: the client types his own amount in PKR instead
// of picking a fixed range. Digits only, grouped with commas while
// typing, so the value read from the form is like "150,000" and the
// submit handler stores it as "PKR 150,000".
export function BudgetInput({
  id,
  name = "budget",
  required = false,
  className = "",
}: {
  id: string;
  name?: string;
  required?: boolean;
  className?: string;
}) {
  const [value, setValue] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 12).replace(/^0+(?=\d)/, "");
    setValue(digits ? Number(digits).toLocaleString("en-US") : "");
  }

  return (
    <span className="block">
      {/* Prefix is positioned inside this wrapper only, which is exactly
          the input height. The hint sits outside it, so the prefix
          centres on the input itself and lines up with the amount. */}
      <span className="relative block">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-base font-semibold leading-none text-muted sm:text-sm"
        >
          PKR
        </span>
        <input
          id={id}
          name={name}
          required={required}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder="150,000"
          aria-describedby={`${id}-hint`}
          value={value}
          onChange={handleChange}
          className={`${className} leading-normal`}
          style={{ paddingLeft: "3.75rem" }}
        />
      </span>
      <span id={`${id}-hint`} className="mt-1 block text-xs text-muted">
        Enter your own budget amount in Pakistani Rupees.
      </span>
    </span>
  );
}

// Turns the typed amount into the stored label, or "" when empty.
// Returns null when the amount is not a positive number.
export function formatCustomBudget(raw: string): string | null {
  const cleaned = String(raw || "").replace(/pkr/gi, "").replace(/[,\s]/g, "").trim();
  if (!cleaned) return "";
  if (!/^\d+$/.test(cleaned)) return null;
  const amount = Number(cleaned);
  if (!Number.isFinite(amount) || amount <= 0 || amount > 1_000_000_000_000) return null;
  return `PKR ${amount.toLocaleString("en-US")}`;
}
