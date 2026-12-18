import { getRssItems } from "./rssService.js";

// escape special regex characters so the query is matched as plain text
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function search(query, sources) {
  const items = await getRssItems(sources);

  // \b = word boundary, "i" = ignore case
  const pattern = new RegExp(`\\b${escapeRegex(query)}\\b`, "i");

  return items.filter(
    (item) =>
      pattern.test(item.title ?? "") ||
      pattern.test(item.info ?? "") ||
      pattern.test(item.content ?? ""),
  );
}
