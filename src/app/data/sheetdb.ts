import type { Property, PropertyStatus } from "./mock-data";
import type { SheetDbPropertyRow } from "./sheetdb-types";

const SHEET_API_URL = import.meta.env.VITE_SHEET_API_URL as string | undefined;
const STATUS_VALUES: PropertyStatus[] = ["Available", "Reserved", "Sold"];

function toText(value: unknown): string {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return String(value);
}

function trimText(value: unknown): string {
  return toText(value).trim();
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

function normalizeDriveUrl(value: unknown, size: number = 1600): string {
  const raw = toText(value);
  if (!raw) return "";

  // If it's already a drive thumbnail link, update the size and return
  if (raw.includes("drive.google.com/thumbnail")) {
    return raw.replace(/sz=w\d+/, `sz=w${size}`);
  }

  // Extract the file ID from any Google Drive sharing URL format:
  let fileId: string | null = null;

  const idParam = raw.match(/[?&]id=([^&]+)/);
  if (idParam) {
    fileId = idParam[1];
  }

  if (!fileId) {
    // Match /file/d/ID or /d/ID (common in sharing and lh3 links)
    const filePath = raw.match(/\/(?:file\/)?d\/([^/&?]+)/);
    if (filePath) fileId = filePath[1];
  }

  if (fileId) {
    // This is the most robust direct CDN format for Google Drive images.
    // It skips redirects and is designed for high-performance gallery serving.
    return `https://lh3.googleusercontent.com/u/0/d/${fileId}=w${size}`;
  }

  return raw;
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
  const statusValue = trimText(row["Status *"]);
  const status = STATUS_VALUES.includes(statusValue as PropertyStatus)
    ? (statusValue as PropertyStatus)
    : "Available";

  const rawImage = row["Main / Thumbnail Image URL *"];
  const image = normalizeDriveUrl(rawImage, 600);
  const gallery = splitMulti(row["Gallery Image URLs"]).map((url) => normalizeDriveUrl(url, 1200));
  const images = gallery.length > 0 ? gallery : image ? [image] : [];

  const areaValue = parseNumber(row["Built-Up Area"]);
  const areaSqft = toSqft(areaValue, row["Built-Up Area Unit"]);

  const investmentHighlights = trimText(row["Investment Highlights"])
    ? trimText(row["Investment Highlights"]).split("\n").map((entry) => entry.trim()).filter(Boolean)
    : [];

  const title = trimText(row["Property Title *"]);
  const slug = trimText(row["Slug"]) || slugify(title);

  // Build a real payment plan object when the sheet says one is available
  const paymentPlanAvailable = parseBoolYesNo(row["Payment Plan Available?"]);
  const currencySymbol = formatCurrencySymbol(row["Currency *"]);
  const monthlyRaw = parseNumber(row["Monthly Payment Amount"]);
  const paymentDuration = trimText(row["Payment Plan Duration"]);
  const paymentPlans = paymentPlanAvailable
    ? [
        {
          name: paymentDuration
            ? `${paymentDuration} Plan`
            : "Flexible Plan",
          description: paymentDuration
            ? `Structured installment plan over ${paymentDuration}`
            : "Structured installment plan",
          downPayment: row["Initial Deposit / Down Payment"]
            ? trimText(row["Initial Deposit / Down Payment"])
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
    price: parseNumber(row["Price *"]) ?? 0,
    currency: trimText(row["Currency *"]) || "USD",
    type: trimText(row["Property Type *"]),
    bedrooms: parseIntSafe(row["Bedrooms"]),
    bathrooms: parseIntSafe(row["Bathrooms"]),
    area: areaSqft,
    status,
    image,
    images,
    description: trimText(row["Property Description *"]),
    investmentHighlights,
    paymentPlans,

    // Listing metadata
    listingType: trimText(row["Listing Type *"]),
    featuredLevel: trimText(row["Featured Level"]),
    verifiedStatus: trimText(row["Verified Status"]),
    developmentStage: trimText(row["Development Stage"]),
    installmentAvailable: parseBoolYesNo(row["Installment Available?"]),
    readyToMoveIn: parseBoolYesNo(row["Ready to Move In?"]),

    // Raw location for filtering
    state: trimText(row["State *"]),
    city: trimText(row["City / LGA *"]),

    // Location extras
    estateName: trimText(row["Estate Name"]),
    fullAddress: trimText(row["Full Address"]),
    landmark: trimText(row["Landmark"]),
    googleMapsLink: trimText(row["Google Maps Link"]),
    coordinates: parseCoordinates(row["Coordinates (Latitude, Longitude)"]),

    // Detailed specs
    toilets: parseIntSafe(row["Toilets"]),
    parkingSpaces: parseIntSafe(row["Parking Spaces"]),
    kitchens: parseIntSafe(row["Kitchens"]),
    livingRooms: parseIntSafe(row["Living Rooms"]),
    numberOfFloors: parseIntSafe(row["Number of Floors"]),
    yearBuilt: parseIntSafe(row["Year Built"]) || null,
    furnishing: trimText(row["Furnishing"]),
    condition: trimText(row["Condition"]),
    flooring: trimText(row["Flooring"]),
    parkingType: trimText(row["Parking Type"]),
    viewType: trimText(row["View Type"]),

    // Land / legal
    landSize: parseNumber(row["Land Size"]),
    landUnit: trimText(row["Land Unit"]),
    numberOfPlots: parseNumber(row["Number of Plots"]),
    titleDocument: trimText(row["Title Document"]),

    // Infrastructure / amenities
    amenities: splitMulti(row["Amenities"]),
    security: splitMulti(row["Security"]),
    powerSupply: splitMulti(row["Power Supply"]),
    waterSupply: splitMulti(row["Water Supply"]),
    internetConnectivity: splitMulti(row["Internet / Connectivity"]),

    // Investment metrics
    roiEstimate: trimText(row["ROI Estimate"]),
    rentalYield: trimText(row["Rental Yield"]),
    capitalAppreciation: trimText(row["Capital Appreciation Estimate"]),
    targetBuyer: splitMulti(row["Target Buyer"]),

    // Financial extras
    serviceCharge: trimText(row["Service Charge (Annual)"]),
    legalFee: trimText(row["Legal Fee"]),
    agencyFee: trimText(row["Agency Fee"]),

    // Media
    videoTourUrl: trimText(row["Video Tour URL"]),
    youtubeLink: trimText(row["YouTube Link"]),
    virtualTourLink: trimText(row["360° Virtual Tour Link"]),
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
