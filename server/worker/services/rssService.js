import Parser from "rss-parser";

const parser = new Parser();

export async function getRssItems(sources) {
  const results = [];

  for (const source of sources) {
    try {
      console.log("Parsing feed: ", source.url);
      const rss = await parser.parseURL(source.url);

      for (const item of rss.items) {
        // url is required in the database, skip items without a link
        if (!item.link) continue;

        const title = item.title || "Untitled";
        const info =
          item.contentSnippet || item.content || item.summary || title;

        results.push({
          title: title.slice(0, 255), // title column is VARCHAR(255)
          info,
          content: item.content || item.summary || item.contentSnippet,
          url: item.link,
          pubDate: item.pubDate,
          sourceId: source.id,
          source: source.name,
        });
      }
    } catch (error) {
      // one broken feed should not stop the others
      console.error(`Failed to parse feed ${source.url}:`, error.message);
    }
  }

  return results;
}
