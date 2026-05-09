import type { Property, PropertyStatus } from "./mock-data";
import type { SheetDbPropertyRow } from "./sheetdb-types";

const SHEET_API_URL = import.meta.env.VITE_SHEET_API_URL as string | undefined;
const STATUS_VALUES: PropertyStatus[] = ["Available", "Reserved", "Sold"];

function parseNumber(value: string): number | null {
  if (!value) return null;
  const normalized = value.replace(/,/g, "").trim();
  const parsed = Number.parseFloat(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

function parseIntSafe(value: string): number {
  if (!value) return 0;
  const normalized = value.replace(/,/g, "").trim();
  const parsed = Number.parseInt(normalized, 10);
  return Number.isFinite(parsed) ? parsed : 0;
}

function parseBoolYesNo(value: string): boolean {
  return value.trim().toLowerCase() === "yes";
}

function splitMulti(value: string): string[] {
  if (!value) return [];
  return value
    .split(/[\n,]+/)
    .map((entry) => entry.trim())
    .filter(Boolean);
}

function parseCoordinates(value: string): { lat: number; lng: number } | null {
  if (!value) return null;
  const parts = value.split(",").map((entry) => Number.parseFloat(entry.trim()));
  if (parts.length !== 2 || parts.some((part) => !Number.isFinite(part))) {
    return null;
  }
  return { lat: parts[0], lng: parts[1] };
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function normalizeDriveUrl(value: string): string {
  if (!value) return "";
  if (value.includes("drive.google.com/uc")) {
    return value;
  }

  const idMatch = value.match(/[?&]id=([^&]+)/);
  if (idMatch) {
    return `https://drive.google.com/uc?export=view&id=${idMatch[1]}`;
  }

  const fileMatch = value.match(/\/file\/d\/([^/]+)/);
  if (fileMatch) {
    return `https://drive.google.com/uc?export=view&id=${fileMatch[1]}`;
  }

  return value;
}

function toLocation(row: SheetDbPropertyRow): string {
  const parts = [
    row["Local Area / Neighbourhood"],
    row["City / LGA *"],
    row["State *"],
  ].filter(Boolean);

  return parts.join(", ");
}

function toSqft(value: number | null, unit: string): number | null {
  if (!value) return null;
  const normalized = unit.trim().toLowerCase();

  if (normalized === "sqft" || normalized === "square feet") {
    return value;
  }

  if (normalized === "sqm" || normalized === "square meter" || normalized === "square meters") {
    return value * 10.7639;
  }

  if (normalized === "acres" || normalized === "acre") {
    return value * 43560;
  }

  if (normalized === "hectares" || normalized === "hectare") {
    return value * 107639;
  }

  return value;
}

export function mapSheetDbRowToProperty(row: SheetDbPropertyRow): Property {
  const statusValue = row["Status *"].trim();
  const status = STATUS_VALUES.includes(statusValue as PropertyStatus)
    ? (statusValue as PropertyStatus)
    : "Available";

  const rawImage = row["Main / Thumbnail Image URL *"];
  const image = normalizeDriveUrl(rawImage);
  const gallery = splitMulti(row["Gallery Image URLs"]).map(normalizeDriveUrl);
  const images = gallery.length > 0 ? gallery : image ? [image] : [];

  const areaValue = parseNumber(row["Built-Up Area"]);
  const areaSqft = toSqft(areaValue, row["Built-Up Area Unit"]) ?? 0;

  const investmentHighlights = row["Investment Highlights"]
    ? row["Investment Highlights"].split("\n").map((entry) => entry.trim()).filter(Boolean)
    : [];

  const title = row["Property Title *"].trim();
  const slug = row["Slug"].trim() || slugify(title);

  return {
    id: slug,
    title,
    location: toLocation(row),
    price: parseNumber(row["Price *"]) ?? 0,
    type: row["Property Type *"].trim(),
    bedrooms: parseIntSafe(row["Bedrooms"]),
    bathrooms: parseIntSafe(row["Bathrooms"]),
    area: areaSqft,
    status,
    image,
    images,
    description: row["Property Description *"].trim(),
    investmentHighlights,
    paymentPlans: [],
  };
}

export async function fetchSheetDbProperties(): Promise<Property[]> {
  if (!SHEET_API_URL) {
    console.error("VITE_SHEET_API_URL is not set.");
    return [];
  }

  const response = await fetch(SHEET_API_URL);
  if (!response.ok) {
    console.error(`SheetDB fetch failed with status ${response.status}.`);
    return [];
  }

  const rows = (await response.json()) as SheetDbPropertyRow[];
  return rows.map(mapSheetDbRowToProperty);
}
