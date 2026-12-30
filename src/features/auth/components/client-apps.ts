export type ClientApp = "shop" | "banking" | "investing" | "delivery" | "health";

/** Each client's app gets its own brand colour. */
export const CLIENT_COLORS: Record<ClientApp, string> = {
  shop: "var(--danger)",
  banking: "var(--brand-blue)",
  investing: "var(--brand-teal-strong)",
  delivery: "var(--warning)",
  health: "var(--success)",
};
