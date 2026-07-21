// Currency utility — PKR is the single, native currency of the app.
// All prices across the app (data.ts, admin panel entries, orders, shipping
// costs, etc.) are stored and entered directly in PKR. There is no USD base
// value and no conversion step; formatPKR only handles display formatting.

/**
 * Formats a PKR amount as a display string, e.g. "Rs 13,622"
 * Uses thousands separators for readability.
 */
export function formatPKR(pkrAmount: number): string {
  return `Rs ${Math.round(pkrAmount).toLocaleString('en-PK')}`;
}
