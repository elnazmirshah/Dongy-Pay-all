// Integer cents to avoid floating-point errors in totals.
export type PaymentMethod = "ideal" | "eea" | "international";
export const MONTHLY_CENTS = 4900;
export const PLATFORM_TX_CENTS = 10;
export function transactionCost(cents: number, method: PaymentMethod) {
  const processing = method === "ideal" ? 29 : Math.round(cents * (method === "eea" ? 0.015 : 0.0325)) + 25;
  return { processing, platform: PLATFORM_TX_CENTS, total: processing + PLATFORM_TX_CENTS };
}
export function splitTotal(items: number[], tipPercent: number) {
  const subtotal = items.reduce((a, b) => a + b, 0);
  const tip = Math.round(subtotal * tipPercent / 100);
  return { subtotal, tip, total: subtotal + tip };
}
