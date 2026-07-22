import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const SITE_URL = "https://sliceincorporated.site";
const WORKSPACE_ROOT = process.cwd();
const DATA_FILE = resolve(WORKSPACE_ROOT, "src/app/data/mock-data.ts");
const SITEMAP_FILE = resolve(WORKSPACE_ROOT, "public/sitemap.xml");

const staticUrls = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/about", changefreq: "monthly", priority: "0.8" },
  { path: "/verified-property", changefreq: "weekly", priority: "0.9" },
  { path: "/verified-property/land-banking", changefreq: "weekly", priority: "0.9" },
  { path: "/vision-web-builders", changefreq: "monthly", priority: "0.9" },
  { path: "/kreatives-hub", changefreq: "monthly", priority: "0.9" },
  { path: "/rules-podcast", changefreq: "weekly", priority: "0.9" },
  { path: "/contact", changefreq: "monthly", priority: "0.7" },
];

function extractSection(source, marker) {
  const markerIndex = source.indexOf(marker);
  if (markerIndex === -1) {
    throw new Error(`Unable to locate section marker: ${marker}`);
  }

  const sectionStart = source.indexOf("[", markerIndex);
  const sectionEnd = source.indexOf("];", sectionStart);
  if (sectionStart === -1 || sectionEnd === -1) {
    throw new Error(`Unable to parse array section for marker: ${marker}`);
  }

  return source.slice(sectionStart, sectionEnd);
}

function extractIds(section, prefix) {
  const idPattern = new RegExp(`id:\\s*\"(${prefix}-[^\"]+)\"`, "g");
  const ids = [];

  let match = idPattern.exec(section);
  while (match) {
    ids.push(match[1]);
    match = idPattern.exec(section);
  }

  return ids;
}

function toUrlBlock(url, changefreq, priority) {
  return [
    "  <url>",
    `    <loc>${url}</loc>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    "  </url>",
  ].join("\n");
}

async function generateSitemap() {
  const dataSource = await readFile(DATA_FILE, "utf8");

  const propertiesSection = extractSection(dataSource, "export const properties");
  const episodesSection = extractSection(dataSource, "export const episodes");

  const propertyIds = extractIds(propertiesSection, "vp");
  const episodeIds = extractIds(episodesSection, "ep");

  const urlBlocks = [];

  for (const entry of staticUrls) {
    urlBlocks.push(toUrlBlock(`${SITE_URL}${entry.path}`, entry.changefreq, entry.priority));
  }

  for (const id of propertyIds) {
    urlBlocks.push(toUrlBlock(`${SITE_URL}/verified-property/${id}`, "weekly", "0.8"));
  }

  for (const id of episodeIds) {
    urlBlocks.push(toUrlBlock(`${SITE_URL}/rules-podcast/${id}`, "weekly", "0.8"));
  }

  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urlBlocks,
    "</urlset>",
    "",
  ].join("\n");

  await writeFile(SITEMAP_FILE, sitemap, "utf8");
  console.log(`Sitemap generated with ${urlBlocks.length} URLs.`);
}

generateSitemap().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
