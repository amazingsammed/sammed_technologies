// Submits every URL in the live sitemap to IndexNow (Bing, Yandex, Seznam and
// other participating engines). Google does not use IndexNow, so it still needs
// the sitemap submitted in Google Search Console.
//
// Usage:
//   npm run seo:indexnow
//   SITE_URL=https://www.sammedtech.com npm run seo:indexnow
//
// The key below must match the filename and contents of
// public/9f2c4b7e8a1d43c6b5e07f2a86d9135c.txt exactly.
const KEY = "9f2c4b7e8a1d43c6b5e07f2a86d9135c";
const siteUrl = (process.env.SITE_URL ?? "https://sammedtech.com").replace(
  /\/$/,
  "",
);
const keyLocation = `${siteUrl}/${KEY}.txt`;

const sitemapResponse = await fetch(`${siteUrl}/sitemap.xml`);

if (!sitemapResponse.ok) {
  throw new Error(
    `Could not load ${siteUrl}/sitemap.xml (HTTP ${sitemapResponse.status}). Deploy first.`,
  );
}

const sitemapXml = await sitemapResponse.text();
const urlList = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (match) => match[1],
);

if (urlList.length === 0) {
  throw new Error("No URLs found in the sitemap.");
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(siteUrl).host,
    key: KEY,
    keyLocation,
    urlList,
  }),
});

if (response.ok) {
  console.log(
    `Submitted ${urlList.length} URLs to IndexNow for ${siteUrl} (HTTP ${response.status}).`,
  );
} else {
  console.error(
    `IndexNow rejected the submission (HTTP ${response.status}): ${await response.text()}`,
  );
  process.exitCode = 1;
}
