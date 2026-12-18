export const CURRENCIES = [
    { code: "XAF", symbol: "FCFA" },
    { code: "XOF", symbol: "FCFA" },
    { code: "EUR", symbol: "€" },
    { code: "USD", symbol: "$" },
    { code: "GBP", symbol: "£" },
    { code: "CAD", symbol: "$" },
    { code: "CHF", symbol: "CHF" },
    { code: "JPY", symbol: "¥" },
    { code: "INR", symbol: "₹" },
    { code: "AUD", symbol: "$" },
];

const ZERO_DECIMAL_CURRENCIES = new Set(["XAF", "XOF", "JPY"]);

export function formatMoney(amount, currency = "XAF") {
    const n = Number(amount) || 0;
    const code = currency?.toUpperCase() || "XAF";
    const isZeroDecimal = ZERO_DECIMAL_CURRENCIES.has(code);

    try {
        return new Intl.NumberFormat("fr-FR", {
            style: "currency",
            currency: code,
            minimumFractionDigits: isZeroDecimal ? 0 : 2,
            maximumFractionDigits: isZeroDecimal ? 0 : 2,
        }).format(n);
    } catch {
        const symbol =
            CURRENCIES.find((c) => c.code === code)?.symbol || "FCFA";
        const formatted = isZeroDecimal
            ? Math.round(n).toLocaleString("fr-FR")
            : n.toFixed(2);

        return `${formatted} ${symbol}`;
    }
}

export function formatDate(date, opts = { month: "short", day: "numeric", year: "numeric" }) {
    if (!date) return "—";
    const d = typeof date === "string" ? new Date(date) : date;
    if (Number.isNaN(d.getTime())) return "—";
    return d.toLocaleDateString("en-US", opts);
}
