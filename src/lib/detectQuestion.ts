import { QueryType } from "../constants/userQueries";

export function detectQuestion(text: string) {
  const q = text.toLowerCase();
  // ✅ MAIN QUESTION DETECTION
  if (
    q.includes("pricing strategy") ||
    (q.includes("this sku") && q.includes("quarter")) ||
    (q.includes("pricing") && q.includes("strategy"))
  ) {
    return QueryType.MAIN_QUESTION;
  }

  if (
    // Natural phrasing:
    ((q.includes("increase") || q.includes("decrease")) &&
      q.includes("price") &&
      q.includes("share")) ||

    // New exact phrasing:
    q.includes("evaluate") &&
    q.includes("market share") &&
    q.includes("price change")
  ) {
    return QueryType.MARKET_SHARE_CHANGE;
  }

  if (q.includes("price pack") || q.includes("ppa") || q.includes("architecture")) {
    return QueryType.PRICE_PACK_ARCHITECTURE
  }

  if (q.includes("sku") && (q.includes("compare") || q.includes("insights"))) {
    return QueryType.SKU_INSIGHTS
  }

  return null;
}
