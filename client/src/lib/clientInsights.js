const MONTHS_HISTORY_COUNT = 6;

const toNumber = (value) => Number(value) || 0;
const roundTwo = (value) => Math.round(value * 100) / 100;

export function isInvoiceOverdue(invoice) {
    return (
        invoice.status === "sent" &&
        Boolean(invoice.dueDate) &&
        new Date(invoice.dueDate) < new Date()
    );
}

export function isInvoicePaid(invoice) {
    return invoice.status === "paid";
}

function buildStatusBreakdown(invoices, totalBilled) {
    const paidAmt = invoices
        .filter(isInvoicePaid)
        .reduce((sum, inv) => sum + toNumber(inv.total), 0);

    const overdueAmt = invoices
        .filter(isInvoiceOverdue)
        .reduce((sum, inv) => sum + toNumber(inv.total), 0);

    const openAmt = Math.max(0, toNumber(totalBilled) - paidAmt - overdueAmt);

    return [
        { name: "Payé", value: roundTwo(paidAmt), fill: "var(--success)" },
        { name: "À régler", value: roundTwo(openAmt), fill: "var(--accent)" },
        { name: "En retard", value: roundTwo(overdueAmt), fill: "var(--danger)" },
    ].filter((item) => item.value > 0);
}

function buildMonthlyBilling(invoices, monthsCount = MONTHS_HISTORY_COUNT) {
    const totalsByMonth = new Map();

    for (const inv of invoices) {
        const date = new Date(inv.issueDate);
        if (Number.isNaN(date.getTime())) continue;

        const key = `${date.getFullYear()}-${date.getMonth()}`;
        const current = totalsByMonth.get(key) ?? 0;
        totalsByMonth.set(key, current + toNumber(inv.total));

        //const totalsByMonth = {}; totalsByMonth[key] = (totalsByMonth[key] || 0) + toNumber(inv.total);
    }

    const now = new Date();
    const monthly = [];

    for (let i = monthsCount - 1; i >= 0; i--) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const key = `${date.getFullYear()}-${date.getMonth()}`;

        monthly.push({
            label: date.toLocaleString("fr-FR", { month: "short" }),
            value: roundTwo(totalsByMonth.get(key) ?? 0),
        });
    }

    return monthly;
}
function computeSummaryMetrics(invoices, totalBilled) {
    const count = invoices.length;
    const paidCount = invoices.filter(isInvoicePaid).length;
    const largest = invoices.reduce(
        (max, inv) => Math.max(max, toNumber(inv.total)),
        0,
    );
    const avgInvoice = count ? toNumber(totalBilled) / count : 0;
    const paidRate = count ? Math.round((paidCount / count) * 100) : 0;

    return { largest, avgInvoice, paidRate };
}


export function computeClientInsights(invoices, stats) {

    const breakdown = buildStatusBreakdown(invoices, stats.totalBilled);
    const monthly = buildMonthlyBilling(invoices);
    const summary = computeSummaryMetrics(invoices, stats.totalBilled);

    return {
        breakdown,
        monthly,
        ...summary,
        hasMonthly: monthly.some((m) => m.value > 0),
    };

}