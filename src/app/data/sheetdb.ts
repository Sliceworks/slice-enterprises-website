import type { Property, PropertyStatus } from "./mock-data";
import type { SheetDbPropertyRow } from "./sheetdb-types";

const SHEET_API_URL = import.meta.env.VITE_SHEET_API_URL as string | undefined;
const STATUS_VALUES: PropertyStatus[] = ["Available", "Reserved", "Sold"];
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes
const LOCAL_STORAGE_KEY = "sew_properties_cache";
const CACHE_VERSION = "v2"; // bump when URL format changes to auto-invalidate old cache
let cachedProperties: Property[] | null = null;
let cachedAt = 0;
let inFlightFetch: Promise<Property[]> | null = null;

function toText(value: unknown): string {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return String(value);
}

function trimText(value: unknown): string {
  return toText(value).trim();
}

function getField(row: SheetDbPropertyRow, keys: string[]): string {
  const record = row as Record<string, unknown>;
  for (const key of keys) {
    const text = trimText(record[key]);
    if (text) return text;
  }
  return "";
}

function parseNumber(value: unknown): number | null {
  const raw = toText(value);
  if (!raw) return null;
  const normalized = raw.replace(/,/g, "").trim();
  const parsed = Number.parseFloat(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

function parseIntSafe(value: unknown): number {
  const raw = toText(value);
  if (!raw) return 0;
  const normalized = raw.replace(/,/g, "").trim();
  const parsed = Number.parseInt(normalized, 10);
  return Number.isFinite(parsed) ? parsed : 0;
}

function parseBoolYesNo(value: unknown): boolean {
  return trimText(value).toLowerCase() === "yes";
}

function splitMulti(value: unknown): string[] {
  const raw = toText(value);
  if (!raw) return [];
  return raw
    .split(/[\n,]+/)
    .map((entry) => entry.trim())
    .filter(Boolean);
}

function parseCoordinates(value: unknown): { lat: number; lng: number } | null {
  const raw = toText(value);
  if (!raw) return null;
  const parts = raw.split(",").map((entry) => Number.parseFloat(entry.trim()));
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

function driveThumbUrl(fileId: string, size: number): string {
  // Drive thumbnail as source — wsrv.nl will cache & convert it to WebP
  const driveThumb = `drive.google.com/thumbnail?id=${fileId}&sz=w${size}`;
  return `https://wsrv.nl/?url=${encodeURIComponent(driveThumb)}&output=webp&w=${size}&q=82`;
}

function normalizeDriveUrl(value: unknown, size: number = 1600): string {
  const raw = toText(value);
  if (!raw) return "";

  // Already processed through wsrv — just return as-is
  if (raw.includes("wsrv.nl")) return raw;

  // Already a drive thumbnail link — extract fileId and re-route through wsrv
  if (raw.includes("drive.google.com/thumbnail")) {
    const idMatch = raw.match(/[?&]id=([^&]+)/);
    if (idMatch) return driveThumbUrl(idMatch[1], size);
  }

  // Extract the file ID from any Google Drive sharing URL format:
  let fileId: string | null = null;

  const idParam = raw.match(/[?&]id=([^&]+)/);
  if (idParam) fileId = idParam[1];

  if (!fileId) {
    const filePath = raw.match(/\/(?:file\/)?d\/([^/&?]+)/);
    if (filePath) fileId = filePath[1];
  }

  if (fileId) {
    return driveThumbUrl(fileId, size);
  }

  return raw;
}

function generateDriveSrcSet(value: unknown): string | undefined {
  const raw = toText(value);
  if (!raw) return undefined;

  let fileId: string | null = null;
  const idParam = raw.match(/[?&]id=([^&]+)/);
  if (idParam) fileId = idParam[1];

  if (!fileId) {
    const filePath = raw.match(/\/(?:file\/)?d\/([^/&?]+)/);
    if (filePath) fileId = filePath[1];
  }

  if (fileId) {
    return [
      `${driveThumbUrl(fileId, 400)} 400w`,
      `${driveThumbUrl(fileId, 600)} 600w`,
      `${driveThumbUrl(fileId, 900)} 900w`,
      `${driveThumbUrl(fileId, 1200)} 1200w`,
    ].join(", ");
  }

  return undefined;
}

function toLocation(row: SheetDbPropertyRow): string {
  const parts = [
    row["Local Area / Neighbourhood"],
    row["City / LGA *"],
    row["State *"],
  ].map(trimText).filter(Boolean);

  return parts.join(", ");
}

function toSqft(value: number | null, unit: unknown): number | null {
  if (!value) return null;
  const normalized = trimText(unit).toLowerCase();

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

function formatCurrencySymbol(currency: unknown): string {
  const map: Record<string, string> = { NGN: "₦", USD: "$", GBP: "£", EUR: "€", AED: "AED " };
  return map[trimText(currency).toUpperCase()] ?? "";
}

export function mapSheetDbRowToProperty(row: SheetDbPropertyRow): Property {
  const statusValue = getField(row, ["Status *", "Status"]);
  const status = STATUS_VALUES.includes(statusValue as PropertyStatus)
    ? (statusValue as PropertyStatus)
    : "Available";

  const imageUrl = getField(row, ["Main / Thumbnail Image URL *", "Main / Thumbnail Image URL"]);
  const image = normalizeDriveUrl(imageUrl, 600);
  const imageSrcSet = generateDriveSrcSet(imageUrl);
  
  const galleryUrls = splitMulti(getField(row, ["Gallery Image URLs", "Gallery Images"]));
  const gallery = galleryUrls.map((url) => normalizeDriveUrl(url, 1200));
  const gallerySrcSets = galleryUrls.map(generateDriveSrcSet).filter((s): s is string => !!s);
  
  const images = gallery.length > 0 ? gallery : image ? [image] : [];
  const imagesSrcSet = gallerySrcSets.length > 0 ? gallerySrcSets : imageSrcSet ? [imageSrcSet] : undefined;

  const areaValue = parseNumber(row["Built-Up Area"]);
  const areaSqft = toSqft(areaValue, row["Built-Up Area Unit"]);

  const investmentHighlightsRaw = getField(row, ["Investment Highlights"]);
  const investmentHighlights = investmentHighlightsRaw
    ? investmentHighlightsRaw.split("\n").map((entry) => entry.trim()).filter(Boolean)
    : [];

  const titleRaw = getField(row, ["Property Title *", "Property Title"]);
  const title = titleRaw || "Untitled Property";
  const rawSlug = getField(row, ["Slug"]);
  const timestampSlug = slugify(getField(row, ["Timestamp"]));
  const slug = rawSlug || slugify(titleRaw) || (timestampSlug ? `property-${timestampSlug}` : "property-unknown");

  // Build a real payment plan object when the sheet says one is available
  const paymentPlanAvailable = parseBoolYesNo(getField(row, ["Payment Plan Available?"]));
  const currencySymbol = formatCurrencySymbol(getField(row, ["Currency *", "Currency"]));
  const monthlyRaw = parseNumber(getField(row, ["Monthly Payment Amount"]));
  const paymentDuration = getField(row, ["Payment Plan Duration"]);
  const paymentPlans = paymentPlanAvailable
    ? [
        {
          name: paymentDuration
            ? `${paymentDuration} Plan`
            : "Flexible Plan",
          description: paymentDuration
            ? `Structured installment plan over ${paymentDuration}`
            : "Structured installment plan",
          downPayment: getField(row, ["Initial Deposit / Down Payment"])
            ? getField(row, ["Initial Deposit / Down Payment"])
            : "—",
          monthlyPayment: monthlyRaw
            ? `${currencySymbol}${monthlyRaw.toLocaleString()}/mo`
            : "—",
        },
      ]
    : [];

  return {
    id: slug,
    title,
    location: toLocation(row),
    price: parseNumber(getField(row, ["Price *", "Price"])) ?? 0,
    currency: getField(row, ["Currency *", "Currency"]) || "USD",
    type: getField(row, ["Property Type *", "Property Type"]),
    bedrooms: parseIntSafe(row["Bedrooms"]),
    bathrooms: parseIntSafe(row["Bathrooms"]),
    area: areaSqft,
    status,
    image,
    imageSrcSet,
    images,
    imagesSrcSet,
    description: getField(row, ["Property Description *", "Property Description"]),
    investmentHighlights,
    paymentPlans,

    // Listing metadata
    listingType: getField(row, ["Listing Type *", "Listing Type"]),
    featuredLevel: getField(row, ["Featured Level"]),
    verifiedStatus: getField(row, ["Verified Status"]),
    developmentStage: getField(row, ["Development Stage"]),
    installmentAvailable: parseBoolYesNo(getField(row, ["Installment Available?"])),
    readyToMoveIn: parseBoolYesNo(getField(row, ["Ready to Move In?"])),

    // Raw location for filtering
    state: getField(row, ["State *", "State"]),
    city: getField(row, ["City / LGA *", "City / LGA"]),

    // Location extras
    estateName: getField(row, ["Estate Name"]),
    fullAddress: getField(row, ["Full Address"]),
    landmark: getField(row, ["Landmark"]),
    googleMapsLink: getField(row, ["Google Maps Link"]),
    coordinates: parseCoordinates(getField(row, ["Coordinates (Latitude, Longitude)"])),

    // Detailed specs
    toilets: parseIntSafe(row["Toilets"]),
    parkingSpaces: parseIntSafe(row["Parking Spaces"]),
    kitchens: parseIntSafe(row["Kitchens"]),
    livingRooms: parseIntSafe(row["Living Rooms"]),
    numberOfFloors: parseIntSafe(row["Number of Floors"]),
    yearBuilt: parseIntSafe(row["Year Built"]) || null,
    furnishing: getField(row, ["Furnishing"]),
    condition: getField(row, ["Condition"]),
    flooring: getField(row, ["Flooring"]),
    parkingType: getField(row, ["Parking Type"]),
    viewType: getField(row, ["View Type"]),

    // Land / legal
    landSize: parseNumber(getField(row, ["Land Size"])),
    landUnit: getField(row, ["Land Unit"]),
    numberOfPlots: parseNumber(getField(row, ["Number of Plots", "Number of units"])),
    titleDocument: getField(row, ["Title Document"]),

    // Infrastructure / amenities
    amenities: splitMulti(getField(row, ["Amenities"])),
    security: splitMulti(getField(row, ["Security"])),
    powerSupply: splitMulti(getField(row, ["Power Supply"])),
    waterSupply: splitMulti(getField(row, ["Water Supply"])),
    internetConnectivity: splitMulti(getField(row, ["Internet / Connectivity"])),

    // Investment metrics
    roiEstimate: getField(row, ["ROI Estimate"]),
    rentalYield: getField(row, ["Rental Yield"]),
    capitalAppreciation: getField(row, ["Capital Appreciation Estimate"]),
    targetBuyer: splitMulti(getField(row, ["Target Buyer"])),

    // Financial extras
    serviceCharge: getField(row, ["Service Charge (Annual)"]),
    legalFee: getField(row, ["Legal Fee"]),
    agencyFee: getField(row, ["Agency Fee"]),

    // Media
    videoTourUrl: getField(row, ["Video Tour URL"]),
    youtubeLink: getField(row, ["YouTube Link"]),
    virtualTourLink: getField(row, ["360° Virtual Tour Link"]),
  };
}

export async function fetchSheetDbProperties(): Promise<Property[]> {
  if (!SHEET_API_URL) {
    console.error("VITE_SHEET_API_URL is not set.");
    return cachedProperties ?? [];
  }

  const now = Date.now();
  
  // 1. Try memory cache
  if (cachedProperties && now - cachedAt < CACHE_TTL_MS) {
    return cachedProperties;
  }

  // 2. Try localStorage cache (stale-while-revalidate)
  if (!cachedProperties && typeof window !== 'undefined') {
    try {
      const localCacheRaw = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (localCacheRaw) {
        const localCache = JSON.parse(localCacheRaw);
        if (
          localCache.version === CACHE_VERSION &&
          localCache.timestamp &&
          now - localCache.timestamp < CACHE_TTL_MS
        ) {
          cachedProperties = localCache.data;
          cachedAt = localCache.timestamp;
          
          // Trigger a background refresh (revalidate) silently
          fetchPropertiesFromApi(SHEET_API_URL).catch(e => console.error("Background fetch failed", e));
          
          return cachedProperties || [];
        }
      }
    } catch (e) {
      console.warn("Failed to read from localStorage cache", e);
    }
  }

  if (inFlightFetch) {
    return inFlightFetch;
  }

  inFlightFetch = fetchPropertiesFromApi(SHEET_API_URL);
  return inFlightFetch;
}

async function fetchPropertiesFromApi(url: string): Promise<Property[]> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      console.error(`SheetDB fetch failed with status ${response.status}.`);
      return cachedProperties ?? [];
    }

    const rows = (await response.json()) as SheetDbPropertyRow[];
    const mapped = rows.map(mapSheetDbRowToProperty);
    
    // Update memory cache
    cachedProperties = mapped;
    cachedAt = Date.now();
    
    // Update localStorage
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify({
          version: CACHE_VERSION,
          data: mapped,
          timestamp: cachedAt
        }));
      } catch (e) {
        console.warn("Failed to write to localStorage cache", e);
      }
    }
    
    return mapped;
  } catch (error) {
    console.error("SheetDB fetch failed.", error);
    return cachedProperties ?? [];
  } finally {
    inFlightFetch = null;
  }
}
