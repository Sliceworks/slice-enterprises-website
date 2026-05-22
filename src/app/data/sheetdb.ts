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

function normalizeDriveUrl(value: string, size: number = 1600): string {
  if (!value) return "";

  // If it's already a drive thumbnail link, update the size and return
  if (value.includes("drive.google.com/thumbnail")) {
    return value.replace(/sz=w\d+/, `sz=w${size}`);
  }

  // Extract the file ID from any Google Drive sharing URL format:
  let fileId: string | null = null;

  const idParam = value.match(/[?&]id=([^&]+)/);
  if (idParam) {
    fileId = idParam[1];
  }

  if (!fileId) {
    // Match /file/d/ID or /d/ID (common in sharing and lh3 links)
    const filePath = value.match(/\/(?:file\/)?d\/([^/&?]+)/);
    if (filePath) fileId = filePath[1];
  }

  if (fileId) {
    // This is the most robust direct CDN format for Google Drive images.
    // It skips redirects and is designed for high-performance gallery serving.
    return `https://lh3.googleusercontent.com/u/0/d/${fileId}=w${size}`;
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

function formatCurrencySymbol(currency: string): string {
  const map: Record<string, string> = { NGN: "₦", USD: "$", GBP: "£", EUR: "€", AED: "AED " };
  return map[currency.trim().toUpperCase()] ?? "";
}

export function mapSheetDbRowToProperty(row: SheetDbPropertyRow): Property {
  const statusValue = row["Status *"].trim();
  const status = STATUS_VALUES.includes(statusValue as PropertyStatus)
    ? (statusValue as PropertyStatus)
    : "Available";

  const rawImage = row["Main / Thumbnail Image URL *"];
  const image = normalizeDriveUrl(rawImage, 600);
  const gallery = splitMulti(row["Gallery Image URLs"]).map((url) => normalizeDriveUrl(url, 1200));
  const images = gallery.length > 0 ? gallery : image ? [image] : [];

  const areaValue = parseNumber(row["Built-Up Area"]);
  const areaSqft = toSqft(areaValue, row["Built-Up Area Unit"]);

  const investmentHighlights = row["Investment Highlights"]
    ? row["Investment Highlights"].split("\n").map((entry) => entry.trim()).filter(Boolean)
    : [];

  const title = row["Property Title *"].trim();
  const slug = row["Slug"].trim() || slugify(title);

  // Build a real payment plan object when the sheet says one is available
  const paymentPlanAvailable = parseBoolYesNo(row["Payment Plan Available?"]);
  const currencySymbol = formatCurrencySymbol(row["Currency *"]);
  const monthlyRaw = parseNumber(row["Monthly Payment Amount"]);
  const paymentPlans = paymentPlanAvailable
    ? [
        {
          name: row["Payment Plan Duration"]
            ? `${row["Payment Plan Duration"]} Plan`
            : "Flexible Plan",
          description: `Structured installment plan${row["Payment Plan Duration"] ? ` over ${row["Payment Plan Duration"]}` : ""}`,
          downPayment: row["Initial Deposit / Down Payment"]
            ? row["Initial Deposit / Down Payment"]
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
    currency: row["Currency *"].trim() || "USD",
    type: row["Property Type *"].trim(),
    bedrooms: parseIntSafe(row["Bedrooms"]),
    bathrooms: parseIntSafe(row["Bathrooms"]),
    area: areaSqft,
    status,
    image,
    images,
    description: row["Property Description *"].trim(),
    investmentHighlights,
    paymentPlans,

    // Listing metadata
    listingType: row["Listing Type *"].trim(),
    featuredLevel: row["Featured Level"].trim(),
    verifiedStatus: row["Verified Status"].trim(),
    developmentStage: row["Development Stage"].trim(),
    installmentAvailable: parseBoolYesNo(row["Installment Available?"]),
    readyToMoveIn: parseBoolYesNo(row["Ready to Move In?"]),

    // Raw location for filtering
    state: row["State *"].trim(),
    city: row["City / LGA *"].trim(),

    // Location extras
    estateName: row["Estate Name"].trim(),
    fullAddress: row["Full Address"].trim(),
    landmark: row["Landmark"].trim(),
    googleMapsLink: row["Google Maps Link"].trim(),
    coordinates: parseCoordinates(row["Coordinates (Latitude, Longitude)"]),

    // Detailed specs
    toilets: parseIntSafe(row["Toilets"]),
    parkingSpaces: parseIntSafe(row["Parking Spaces"]),
    kitchens: parseIntSafe(row["Kitchens"]),
    livingRooms: parseIntSafe(row["Living Rooms"]),
    numberOfFloors: parseIntSafe(row["Number of Floors"]),
    yearBuilt: parseIntSafe(row["Year Built"]) || null,
    furnishing: row["Furnishing"].trim(),
    condition: row["Condition"].trim(),
    flooring: row["Flooring"].trim(),
    parkingType: row["Parking Type"].trim(),
    viewType: row["View Type"].trim(),

    // Land / legal
    landSize: parseNumber(row["Land Size"]),
    landUnit: row["Land Unit"].trim(),
    numberOfPlots: parseNumber(row["Number of Plots"]),
    titleDocument: row["Title Document"].trim(),

    // Infrastructure / amenities
    amenities: splitMulti(row["Amenities"]),
    security: splitMulti(row["Security"]),
    powerSupply: splitMulti(row["Power Supply"]),
    waterSupply: splitMulti(row["Water Supply"]),
    internetConnectivity: splitMulti(row["Internet / Connectivity"]),

    // Investment metrics
    roiEstimate: row["ROI Estimate"].trim(),
    rentalYield: row["Rental Yield"].trim(),
    capitalAppreciation: row["Capital Appreciation Estimate"].trim(),
    targetBuyer: splitMulti(row["Target Buyer"]),

    // Financial extras
    serviceCharge: row["Service Charge (Annual)"].trim(),
    legalFee: row["Legal Fee"].trim(),
    agencyFee: row["Agency Fee"].trim(),

    // Media
    videoTourUrl: row["Video Tour URL"].trim(),
    youtubeLink: row["YouTube Link"].trim(),
    virtualTourLink: row["360° Virtual Tour Link"].trim(),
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
