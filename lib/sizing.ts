export type FitPreference = "slim" | "regular" | "relaxed";
export type GarmentCategory = "tshirt" | "shirt" | "jeans" | "kurta";
export type BodyBuild = "lean" | "average" | "athletic" | "broad";
export type MeasurementUnit = "in" | "cm";
export type BrandRegion = "India" | "USA" | "UK" | "Europe" | "Japan / Asia";

export interface BodyMeasurements {
  heightCm?: number;
  weightKg?: number;
  chest?: number; // inches
  waist?: number; // inches
  hip?: number; // inches
  shoulder?: number; // inches
  sleeve?: number; // inches
  inseam?: number; // inches
}

export interface SizeProfile {
  id: string;
  name: string;
  relation: "Me" | "Partner" | "Family" | "Other";
  mode: "quick" | "detailed";
  build: BodyBuild;
  fit: FitPreference;
  unit: MeasurementUnit;
  measurements: BodyMeasurements;
  updatedAt: string;
}

export interface ChartRow {
  size: string;
  euLabel?: string;
  chest?: number;
  waist?: number;
  hip?: number;
  shoulder?: number;
  inseam?: number;
}

export interface BrandDefinition {
  slug: string;
  name: string;
  region: BrandRegion;
  country: string;
  origin: string;
  cutStyle: string;
  fabricNote: string;
  categories: GarmentCategory[];
  charts: Partial<Record<GarmentCategory, ChartRow[]>>;
}

export interface ZoneFit {
  zone: "Chest" | "Waist" | "Hip" | "Shoulder" | "Inseam";
  bodyIn: number;
  garmentIn: number;
  easeIn: number;
  status: "Too Tight" | "Snug" | "Spot-On" | "Roomy" | "Too Loose";
}

export interface SizeRecommendation {
  brandSlug: string;
  brandName: string;
  region: BrandRegion;
  country: string;
  origin: string;
  cutStyle: string;
  category: GarmentCategory;
  recommendedSize: string;
  euLabel?: string;
  nextBestSize: string;
  confidence: number;
  fitTag: "Spot-On Fit" | "Slightly Snug" | "Relaxed Drape" | "Size Up Suggested";
  reason: string;
  zones: ZoneFit[];
  chartRows: ChartRow[];
}

export const CATEGORY_LABELS: Record<GarmentCategory, string> = {
  tshirt: "T-Shirts & Tops",
  shirt: "Shirts & Formals",
  jeans: "Jeans & Trousers",
  kurta: "Kurtas & Ethnic",
};

export const REGIONS: BrandRegion[] = [
  "India",
  "USA",
  "Europe",
  "UK",
  "Japan / Asia",
];

export const INTERNATIONAL_SIZE_MATRIX = {
  menTops: [
    { alpha: "XS", inTag: "34–36", us: "XS (34)", uk: "34–36", eu: "44", jp: "S", chestIn: "34–35″" },
    { alpha: "S", inTag: "38", us: "S (36)", uk: "36–38", eu: "46", jp: "M", chestIn: "36–37″" },
    { alpha: "M", inTag: "40", us: "M (38–40)", uk: "39–41", eu: "48–50", jp: "L", chestIn: "38–40″" },
    { alpha: "L", inTag: "42", us: "L (42)", uk: "42–44", eu: "52", jp: "XL", chestIn: "41–43″" },
    { alpha: "XL", inTag: "44", us: "XL (44–46)", uk: "45–47", eu: "54–56", jp: "XXL", chestIn: "44–46″" },
    { alpha: "XXL", inTag: "46", us: "XXL (48+)", uk: "48–50", eu: "58", jp: "3XL", chestIn: "47–50″" },
  ],
  womenTops: [
    { alpha: "XS", inTag: "32", us: "0–2", uk: "4–6", eu: "32–34", jp: "5–7", chestIn: "31–32″" },
    { alpha: "S", inTag: "34", us: "4–6", uk: "8–10", eu: "36–38", jp: "9–11", chestIn: "33–35″" },
    { alpha: "M", inTag: "36", us: "8–10", uk: "12–14", eu: "40–42", jp: "13–15", chestIn: "36–38″" },
    { alpha: "L", inTag: "38", us: "12–14", uk: "16–18", eu: "44–46", jp: "17–19", chestIn: "39–41″" },
    { alpha: "XL", inTag: "40", us: "16", uk: "20", eu: "48", jp: "21", chestIn: "42–44″" },
    { alpha: "XXL", inTag: "42", us: "18", uk: "22", eu: "50", jp: "23", chestIn: "45–47″" },
  ],
};

function stdJeans(waistOffset = 0, euStart = 36): ChartRow[] {
  return [
    { size: "28", euLabel: `EU ${euStart}`, waist: 28 + waistOffset, hip: 35.5 + waistOffset, inseam: 30.5 },
    { size: "30", euLabel: `EU ${euStart + 2}`, waist: 30 + waistOffset, hip: 37.5 + waistOffset, inseam: 31.0 },
    { size: "32", euLabel: `EU ${euStart + 4}`, waist: 32 + waistOffset, hip: 39.5 + waistOffset, inseam: 31.5 },
    { size: "34", euLabel: `EU ${euStart + 6}`, waist: 34 + waistOffset, hip: 41.5 + waistOffset, inseam: 32.0 },
    { size: "36", euLabel: `EU ${euStart + 8}`, waist: 36 + waistOffset, hip: 43.5 + waistOffset, inseam: 32.0 },
    { size: "38", euLabel: `EU ${euStart + 10}`, waist: 38 + waistOffset, hip: 45.5 + waistOffset, inseam: 32.0 },
  ];
}

export const BRANDS: BrandDefinition[] = [
  // ================= EUROPE =================
  {
    slug: "zara",
    name: "Zara",
    region: "Europe",
    country: "Spain",
    origin: "EU Slim Cut",
    cutStyle: "Tailored & tapered European block",
    fabricNote: "Runs ~1.5–2″ slimmer in chest and shoulders than US or Indian relaxed labels.",
    categories: ["tshirt", "shirt", "jeans"],
    charts: {
      tshirt: [
        { size: "XS", euLabel: "EU 44", chest: 35.5, shoulder: 16.0, waist: 29 },
        { size: "S", euLabel: "EU 46", chest: 37.0, shoulder: 16.6, waist: 31 },
        { size: "M", euLabel: "EU 48", chest: 38.5, shoulder: 17.2, waist: 32.5 },
        { size: "L", euLabel: "EU 50", chest: 40.5, shoulder: 17.9, waist: 34.5 },
        { size: "XL", euLabel: "EU 52", chest: 43.0, shoulder: 18.6, waist: 37 },
        { size: "XXL", euLabel: "EU 54", chest: 45.5, shoulder: 19.3, waist: 39.5 },
      ],
      shirt: [
        { size: "S", euLabel: "EU 38", chest: 38.0, shoulder: 16.8, waist: 33 },
        { size: "M", euLabel: "EU 40", chest: 39.5, shoulder: 17.4, waist: 35 },
        { size: "L", euLabel: "EU 42", chest: 41.5, shoulder: 18.1, waist: 37 },
        { size: "XL", euLabel: "EU 44", chest: 44.0, shoulder: 18.8, waist: 39.5 },
      ],
      jeans: stdJeans(-0.5, 36),
    },
  },
  {
    slug: "hm",
    name: "H&M",
    region: "Europe",
    country: "Sweden",
    origin: "EU Standard",
    cutStyle: "Regular global block with moderate ease",
    fabricNote: "Consistent EU grading; cotton jersey allows natural everyday drape.",
    categories: ["tshirt", "shirt", "jeans"],
    charts: {
      tshirt: [
        { size: "XS", euLabel: "EU 42", chest: 36.0, shoulder: 16.2, waist: 30 },
        { size: "S", euLabel: "EU 44–46", chest: 38.0, shoulder: 16.9, waist: 32 },
        { size: "M", euLabel: "EU 48–50", chest: 40.0, shoulder: 17.6, waist: 34 },
        { size: "L", euLabel: "EU 52–54", chest: 42.5, shoulder: 18.4, waist: 36.5 },
        { size: "XL", euLabel: "EU 56–58", chest: 45.0, shoulder: 19.2, waist: 39 },
        { size: "XXL", euLabel: "EU 60", chest: 48.0, shoulder: 20.0, waist: 42 },
      ],
      shirt: [
        { size: "S", euLabel: "EU 38", chest: 39.0, shoulder: 17.0, waist: 35 },
        { size: "M", euLabel: "EU 40", chest: 41.0, shoulder: 17.7, waist: 37 },
        { size: "L", euLabel: "EU 42", chest: 43.5, shoulder: 18.5, waist: 39.5 },
        { size: "XL", euLabel: "EU 44", chest: 46.0, shoulder: 19.3, waist: 42 },
      ],
      jeans: stdJeans(0.5, 38),
    },
  },
  {
    slug: "mango",
    name: "Mango",
    region: "Europe",
    country: "Spain",
    origin: "EU Tailored Slim",
    cutStyle: "Mediterranean slim silhouette across tops & blazers",
    fabricNote: "Runs slightly narrower in shoulders & chest than UK/US brands.",
    categories: ["tshirt", "shirt", "jeans"],
    charts: {
      tshirt: [
        { size: "XS", euLabel: "EU 44", chest: 35.5, shoulder: 16.1, waist: 29.5 },
        { size: "S", euLabel: "EU 46", chest: 37.5, shoulder: 16.7, waist: 31.5 },
        { size: "M", euLabel: "EU 48", chest: 39.0, shoulder: 17.3, waist: 33.5 },
        { size: "L", euLabel: "EU 50", chest: 41.0, shoulder: 18.0, waist: 35.5 },
        { size: "XL", euLabel: "EU 52", chest: 43.5, shoulder: 18.7, waist: 38 },
      ],
      shirt: [
        { size: "S", euLabel: "EU 38", chest: 38.5, shoulder: 16.8, waist: 33.5 },
        { size: "M", euLabel: "EU 40", chest: 40.0, shoulder: 17.5, waist: 35.5 },
        { size: "L", euLabel: "EU 42", chest: 42.0, shoulder: 18.2, waist: 37.5 },
        { size: "XL", euLabel: "EU 44", chest: 44.5, shoulder: 18.9, waist: 40 },
      ],
      jeans: stdJeans(-0.5, 36),
    },
  },
  {
    slug: "massimo-dutti",
    name: "Massimo Dutti",
    region: "Europe",
    country: "Spain",
    origin: "EU Smart Tailored",
    cutStyle: "Refined tailored block with structured shoulder",
    fabricNote: "Slightly roomier than Zara in upper chest while keeping sharp waist taper.",
    categories: ["shirt", "tshirt", "jeans"],
    charts: {
      shirt: [
        { size: "S", euLabel: "EU 38", chest: 39.0, shoulder: 17.1, waist: 34.5 },
        { size: "M", euLabel: "EU 40", chest: 41.0, shoulder: 17.8, waist: 36.5 },
        { size: "L", euLabel: "EU 42", chest: 43.0, shoulder: 18.5, waist: 38.5 },
        { size: "XL", euLabel: "EU 44", chest: 45.5, shoulder: 19.2, waist: 41 },
      ],
      tshirt: [
        { size: "S", euLabel: "EU 46", chest: 38.0, shoulder: 16.9, waist: 32.5 },
        { size: "M", euLabel: "EU 48–50", chest: 40.0, shoulder: 17.6, waist: 34.5 },
        { size: "L", euLabel: "EU 52", chest: 42.5, shoulder: 18.3, waist: 37 },
        { size: "XL", euLabel: "EU 54", chest: 45.0, shoulder: 19.0, waist: 39.5 },
      ],
      jeans: stdJeans(0, 38),
    },
  },
  {
    slug: "lacoste",
    name: "Lacoste",
    region: "Europe",
    country: "France",
    origin: "FR Numeric (3–7)",
    cutStyle: "Classic French petit-piqué polo & shirt block",
    fabricNote: "Numeric sizes (3=S, 4=M, 5=L, 6=XL); piqué cotton relaxes slightly with wear.",
    categories: ["tshirt", "shirt"],
    charts: {
      tshirt: [
        { size: "3 (S)", euLabel: "FR 3", chest: 38.0, shoulder: 16.9, waist: 33 },
        { size: "4 (M)", euLabel: "FR 4", chest: 40.5, shoulder: 17.7, waist: 35.5 },
        { size: "5 (L)", euLabel: "FR 5", chest: 43.0, shoulder: 18.4, waist: 38 },
        { size: "6 (XL)", euLabel: "FR 6", chest: 45.5, shoulder: 19.2, waist: 40.5 },
        { size: "7 (XXL)", euLabel: "FR 7", chest: 48.0, shoulder: 20.0, waist: 43 },
      ],
      shirt: [
        { size: "39 (S)", euLabel: "FR 39", chest: 39.5, shoulder: 17.1, waist: 35 },
        { size: "40 (M)", euLabel: "FR 40", chest: 41.5, shoulder: 17.8, waist: 37 },
        { size: "42 (L)", euLabel: "FR 42", chest: 44.0, shoulder: 18.6, waist: 39.5 },
        { size: "44 (XL)", euLabel: "FR 44", chest: 46.5, shoulder: 19.4, waist: 42 },
      ],
    },
  },
  {
    slug: "adidas",
    name: "Adidas",
    region: "Europe",
    country: "Germany",
    origin: "Global Athletic Cut",
    cutStyle: "Sport-contoured torso with flexible shoulder gusset",
    fabricNote: "Performance tees sit closer; Originals streetwear drops run 1″ roomier.",
    categories: ["tshirt", "jeans"],
    charts: {
      tshirt: [
        { size: "XS", euLabel: "EU 42", chest: 35.5, shoulder: 16.2, waist: 29.5 },
        { size: "S", euLabel: "EU 44–46", chest: 38.0, shoulder: 16.9, waist: 32 },
        { size: "M", euLabel: "EU 48–50", chest: 40.5, shoulder: 17.7, waist: 34.5 },
        { size: "L", euLabel: "EU 52–54", chest: 43.5, shoulder: 18.5, waist: 37.5 },
        { size: "XL", euLabel: "EU 56–58", chest: 46.5, shoulder: 19.4, waist: 40.5 },
        { size: "XXL", euLabel: "EU 60", chest: 49.5, shoulder: 20.2, waist: 43.5 },
      ],
      jeans: stdJeans(0.5, 38),
    },
  },
  {
    slug: "puma",
    name: "Puma",
    region: "Europe",
    country: "Germany",
    origin: "EU Athletic Taper",
    cutStyle: "Athletic tapered cut through chest & waist",
    fabricNote: "DryCELL jerseys hug shoulders; size up if between sizes for relaxed wear.",
    categories: ["tshirt", "jeans"],
    charts: {
      tshirt: [
        { size: "S", euLabel: "EU 46", chest: 37.5, shoulder: 16.8, waist: 31.5 },
        { size: "M", euLabel: "EU 48–50", chest: 40.0, shoulder: 17.6, waist: 34 },
        { size: "L", euLabel: "EU 52", chest: 42.5, shoulder: 18.4, waist: 36.5 },
        { size: "XL", euLabel: "EU 54–56", chest: 45.5, shoulder: 19.2, waist: 39.5 },
        { size: "XXL", euLabel: "EU 58", chest: 48.5, shoulder: 20.0, waist: 42.5 },
      ],
      jeans: stdJeans(0, 38),
    },
  },

  // ================= USA =================
  {
    slug: "nike",
    name: "Nike",
    region: "USA",
    country: "United States",
    origin: "US Athletic Fit",
    cutStyle: "Athletic contoured chest with roomy arm mobility",
    fabricNote: "Standard Fit tees give balanced room; Dri-FIT Slim runs ~1″ tighter.",
    categories: ["tshirt", "jeans"],
    charts: {
      tshirt: [
        { size: "XS", euLabel: "US XS", chest: 36.0, shoulder: 16.4, waist: 30 },
        { size: "S", euLabel: "US S", chest: 38.5, shoulder: 17.1, waist: 32.5 },
        { size: "M", euLabel: "US M", chest: 41.0, shoulder: 17.8, waist: 35 },
        { size: "L", euLabel: "US L", chest: 44.0, shoulder: 18.6, waist: 38 },
        { size: "XL", euLabel: "US XL", chest: 47.0, shoulder: 19.5, waist: 41 },
        { size: "XXL", euLabel: "US XXL", chest: 50.0, shoulder: 20.4, waist: 44 },
      ],
      jeans: stdJeans(0.5, 38),
    },
  },
  {
    slug: "gap",
    name: "Gap",
    region: "USA",
    country: "United States",
    origin: "US Relaxed Standard",
    cutStyle: "Generous American casual block",
    fabricNote: "Runs ~1.5″ roomier than Zara; most Indian shoppers fit 1 size down from EU slim.",
    categories: ["tshirt", "shirt", "jeans"],
    charts: {
      tshirt: [
        { size: "XS", euLabel: "US XS", chest: 37.0, shoulder: 16.7, waist: 32 },
        { size: "S", euLabel: "US S", chest: 39.5, shoulder: 17.4, waist: 34.5 },
        { size: "M", euLabel: "US M", chest: 42.0, shoulder: 18.1, waist: 37 },
        { size: "L", euLabel: "US L", chest: 45.0, shoulder: 18.9, waist: 40 },
        { size: "XL", euLabel: "US XL", chest: 48.0, shoulder: 19.8, waist: 43 },
      ],
      shirt: [
        { size: "S", euLabel: "US S", chest: 40.5, shoulder: 17.5, waist: 36.5 },
        { size: "M", euLabel: "US M", chest: 43.0, shoulder: 18.2, waist: 39 },
        { size: "L", euLabel: "US L", chest: 46.0, shoulder: 19.0, waist: 42 },
        { size: "XL", euLabel: "US XL", chest: 49.0, shoulder: 19.8, waist: 45 },
      ],
      jeans: stdJeans(1.0, 38),
    },
  },
  {
    slug: "ralph-lauren",
    name: "Polo Ralph Lauren",
    region: "USA",
    country: "United States",
    origin: "US Classic Preppy",
    cutStyle: "Classic generous American cut (Custom Slim runs 1 size smaller)",
    fabricNote: "Traditional Classic Fit has ample chest & waist ease; Oxford cotton has zero stretch.",
    categories: ["tshirt", "shirt", "jeans"],
    charts: {
      tshirt: [
        { size: "S", euLabel: "US S", chest: 39.5, shoulder: 17.4, waist: 35 },
        { size: "M", euLabel: "US M", chest: 42.5, shoulder: 18.2, waist: 38 },
        { size: "L", euLabel: "US L", chest: 45.5, shoulder: 19.0, waist: 41 },
        { size: "XL", euLabel: "US XL", chest: 48.5, shoulder: 19.9, waist: 44 },
      ],
      shirt: [
        { size: "S", euLabel: "US 14.5", chest: 40.5, shoulder: 17.6, waist: 37 },
        { size: "M", euLabel: "US 15.5", chest: 43.5, shoulder: 18.4, waist: 40 },
        { size: "L", euLabel: "US 16.5", chest: 46.5, shoulder: 19.2, waist: 43 },
        { size: "XL", euLabel: "US 17.5", chest: 49.5, shoulder: 20.0, waist: 46 },
      ],
      jeans: stdJeans(1.0, 38),
    },
  },
  {
    slug: "calvin-klein",
    name: "Calvin Klein",
    region: "USA",
    country: "United States",
    origin: "US Modern Tailored",
    cutStyle: "Clean minimalist US slim-regular cut",
    fabricNote: "Stretch cotton tees and shirts hug shoulders cleanly without boxy excess.",
    categories: ["tshirt", "shirt", "jeans"],
    charts: {
      tshirt: [
        { size: "S", euLabel: "US S", chest: 38.0, shoulder: 17.0, waist: 33 },
        { size: "M", euLabel: "US M", chest: 40.5, shoulder: 17.7, waist: 35.5 },
        { size: "L", euLabel: "US L", chest: 43.0, shoulder: 18.5, waist: 38 },
        { size: "XL", euLabel: "US XL", chest: 46.0, shoulder: 19.3, waist: 41 },
      ],
      shirt: [
        { size: "S", euLabel: "US 15", chest: 39.5, shoulder: 17.2, waist: 35 },
        { size: "M", euLabel: "US 15.5", chest: 41.5, shoulder: 17.9, waist: 37 },
        { size: "L", euLabel: "US 16.5", chest: 44.0, shoulder: 18.7, waist: 39.5 },
        { size: "XL", euLabel: "US 17.5", chest: 46.5, shoulder: 19.5, waist: 42 },
      ],
      jeans: stdJeans(0, 38),
    },
  },
  {
    slug: "tommy-hilfiger",
    name: "Tommy Hilfiger",
    region: "USA",
    country: "United States",
    origin: "US Heritage Standard",
    cutStyle: "Balanced US casual-smart fit",
    fabricNote: "Predictable American grading with comfortable chest room.",
    categories: ["tshirt", "shirt", "jeans"],
    charts: {
      tshirt: [
        { size: "S", euLabel: "US S", chest: 39.0, shoulder: 17.2, waist: 34 },
        { size: "M", euLabel: "US M", chest: 41.5, shoulder: 17.9, waist: 36.5 },
        { size: "L", euLabel: "US L", chest: 44.0, shoulder: 18.7, waist: 39 },
        { size: "XL", euLabel: "US XL", chest: 47.0, shoulder: 19.5, waist: 42 },
      ],
      shirt: [
        { size: "S", euLabel: "US S", chest: 40.0, shoulder: 17.3, waist: 36 },
        { size: "M", euLabel: "US M", chest: 42.5, shoulder: 18.1, waist: 38.5 },
        { size: "L", euLabel: "US L", chest: 45.0, shoulder: 18.9, waist: 41 },
        { size: "XL", euLabel: "US XL", chest: 48.0, shoulder: 19.7, waist: 44 },
      ],
      jeans: stdJeans(0.5, 38),
    },
  },
  {
    slug: "levis",
    name: "Levi's",
    region: "USA",
    country: "United States",
    origin: "Global Denim Standard",
    cutStyle: "True waist sizing with 1–2% elastane stretch denim options",
    fabricNote: "Waist tags reflect actual waistband circumference with mid-rise hip shaping.",
    categories: ["jeans", "tshirt", "shirt"],
    charts: {
      jeans: stdJeans(0.5, 38),
      tshirt: [
        { size: "S", euLabel: "US S", chest: 38.0, shoulder: 17.0, waist: 33 },
        { size: "M", euLabel: "US M", chest: 40.5, shoulder: 17.7, waist: 35.5 },
        { size: "L", euLabel: "US L", chest: 43.0, shoulder: 18.5, waist: 38 },
        { size: "XL", euLabel: "US XL", chest: 45.5, shoulder: 19.3, waist: 40.5 },
      ],
      shirt: [
        { size: "S", euLabel: "US S", chest: 39.5, shoulder: 17.1, waist: 35 },
        { size: "M", euLabel: "US M", chest: 41.5, shoulder: 17.8, waist: 37.5 },
        { size: "L", euLabel: "US L", chest: 44.0, shoulder: 18.6, waist: 40 },
        { size: "XL", euLabel: "US XL", chest: 46.5, shoulder: 19.4, waist: 42.5 },
      ],
    },
  },

  // ================= UK =================
  {
    slug: "marks-spencer",
    name: "Marks & Spencer (M&S)",
    region: "UK",
    country: "United Kingdom",
    origin: "UK Classic Fit",
    cutStyle: "Generous British standard block for comfort & durability",
    fabricNote: "True UK chest grading; formal shirts & trousers allow generous everyday ease.",
    categories: ["tshirt", "shirt", "jeans"],
    charts: {
      tshirt: [
        { size: "S", euLabel: "UK 36–38", chest: 39.0, shoulder: 17.2, waist: 34 },
        { size: "M", euLabel: "UK 39–41", chest: 41.5, shoulder: 18.0, waist: 36.5 },
        { size: "L", euLabel: "UK 42–44", chest: 44.5, shoulder: 18.8, waist: 39.5 },
        { size: "XL", euLabel: "UK 45–47", chest: 47.5, shoulder: 19.6, waist: 42.5 },
      ],
      shirt: [
        { size: "S (15″)", euLabel: "UK 38", chest: 40.5, shoulder: 17.4, waist: 36.5 },
        { size: "M (15.5″)", euLabel: "UK 40", chest: 43.0, shoulder: 18.1, waist: 39 },
        { size: "L (16.5″)", euLabel: "UK 42", chest: 45.5, shoulder: 18.9, waist: 41.5 },
        { size: "XL (17.5″)", euLabel: "UK 44", chest: 48.0, shoulder: 19.7, waist: 44 },
      ],
      jeans: stdJeans(1.0, 38),
    },
  },
  {
    slug: "asos",
    name: "ASOS Design",
    region: "UK",
    country: "United Kingdom",
    origin: "UK Youth Contemporary",
    cutStyle: "Trend-driven slim & boxy UK cuts",
    fabricNote: "Muscle/slim lines hug tightly; oversized drops run 2″ wider than tagged size.",
    categories: ["tshirt", "shirt", "jeans"],
    charts: {
      tshirt: [
        { size: "XS", euLabel: "UK 34–36", chest: 36.0, shoulder: 16.3, waist: 30 },
        { size: "S", euLabel: "UK 36–38", chest: 38.0, shoulder: 17.0, waist: 32 },
        { size: "M", euLabel: "UK 38–40", chest: 40.0, shoulder: 17.7, waist: 34 },
        { size: "L", euLabel: "UK 40–42", chest: 42.5, shoulder: 18.4, waist: 36.5 },
        { size: "XL", euLabel: "UK 42–44", chest: 45.0, shoulder: 19.2, waist: 39 },
      ],
      shirt: [
        { size: "S", euLabel: "UK 38", chest: 39.0, shoulder: 17.0, waist: 34 },
        { size: "M", euLabel: "UK 40", chest: 41.0, shoulder: 17.7, waist: 36 },
        { size: "L", euLabel: "UK 42", chest: 43.5, shoulder: 18.5, waist: 38.5 },
        { size: "XL", euLabel: "UK 44", chest: 46.0, shoulder: 19.3, waist: 41 },
      ],
      jeans: stdJeans(0, 38),
    },
  },
  {
    slug: "superdry",
    name: "Superdry",
    region: "UK",
    country: "United Kingdom",
    origin: "UK Slim Fitted",
    cutStyle: "Notoriously slim & fitted British-Japanese block",
    fabricNote: "Runs ~1 full size smaller than UK/US peers; almost everyone sizes up.",
    categories: ["tshirt", "shirt"],
    charts: {
      tshirt: [
        { size: "S", euLabel: "UK 36", chest: 36.5, shoulder: 16.4, waist: 31 },
        { size: "M", euLabel: "UK 38", chest: 38.5, shoulder: 17.1, waist: 33 },
        { size: "L", euLabel: "UK 40", chest: 40.5, shoulder: 17.8, waist: 35 },
        { size: "XL", euLabel: "UK 42", chest: 42.5, shoulder: 18.5, waist: 37 },
        { size: "XXL", euLabel: "UK 44", chest: 44.5, shoulder: 19.2, waist: 39 },
      ],
      shirt: [
        { size: "S", euLabel: "UK 36", chest: 37.5, shoulder: 16.6, waist: 32.5 },
        { size: "M", euLabel: "UK 38", chest: 39.5, shoulder: 17.3, waist: 34.5 },
        { size: "L", euLabel: "UK 40", chest: 41.5, shoulder: 18.0, waist: 36.5 },
        { size: "XL", euLabel: "UK 42", chest: 43.5, shoulder: 18.7, waist: 38.5 },
      ],
    },
  },

  // ================= JAPAN / ASIA =================
  {
    slug: "uniqlo",
    name: "Uniqlo",
    region: "Japan / Asia",
    country: "Japan",
    origin: "JP Precision Fit",
    cutStyle: "Balanced Asian grading with clean shoulder lines",
    fabricNote: "Slightly shorter torso & narrower shoulder than US brands; lists actual garment specs.",
    categories: ["tshirt", "shirt", "jeans"],
    charts: {
      tshirt: [
        { size: "XS", euLabel: "JP S", chest: 36.5, shoulder: 16.5, waist: 31 },
        { size: "S", euLabel: "JP M", chest: 38.5, shoulder: 17.1, waist: 33 },
        { size: "M", euLabel: "JP L", chest: 40.5, shoulder: 17.8, waist: 35 },
        { size: "L", euLabel: "JP XL", chest: 43.0, shoulder: 18.5, waist: 37.5 },
        { size: "XL", euLabel: "JP XXL", chest: 46.0, shoulder: 19.4, waist: 40.5 },
      ],
      shirt: [
        { size: "S", euLabel: "JP M", chest: 39.5, shoulder: 17.2, waist: 35.5 },
        { size: "M", euLabel: "JP L", chest: 41.5, shoulder: 17.9, waist: 37.5 },
        { size: "L", euLabel: "JP XL", chest: 44.0, shoulder: 18.7, waist: 40 },
        { size: "XL", euLabel: "JP XXL", chest: 47.0, shoulder: 19.6, waist: 43 },
      ],
      jeans: stdJeans(0.5, 38),
    },
  },
  {
    slug: "muji",
    name: "Muji",
    region: "Japan / Asia",
    country: "Japan",
    origin: "JP Minimalist Relaxed",
    cutStyle: "Boxy breathable organic cotton & linen silhouettes",
    fabricNote: "Natural woven shirts have relaxed chest ease with shorter Asian sleeve length.",
    categories: ["tshirt", "shirt"],
    charts: {
      tshirt: [
        { size: "XS–S", euLabel: "JP S", chest: 38.5, shoulder: 17.2, waist: 34 },
        { size: "S–M", euLabel: "JP M", chest: 41.0, shoulder: 17.9, waist: 36.5 },
        { size: "M–L", euLabel: "JP L", chest: 43.5, shoulder: 18.7, waist: 39 },
        { size: "L–XL", euLabel: "JP XL", chest: 46.5, shoulder: 19.5, waist: 42 },
      ],
      shirt: [
        { size: "S", euLabel: "JP S", chest: 40.5, shoulder: 17.4, waist: 37 },
        { size: "M", euLabel: "JP M", chest: 42.5, shoulder: 18.1, waist: 39 },
        { size: "L", euLabel: "JP L", chest: 45.0, shoulder: 18.9, waist: 41.5 },
        { size: "XL", euLabel: "JP XL", chest: 47.5, shoulder: 19.7, waist: 44 },
      ],
    },
  },

  // ================= INDIA =================
  {
    slug: "snitch",
    name: "Snitch",
    region: "India",
    country: "India",
    origin: "Indian D2C Slim",
    cutStyle: "Sharp youthful slim-to-regular streetwear cuts",
    fabricNote: "Tailored closely through torso and shoulders; stretch blends on casual shirts.",
    categories: ["tshirt", "shirt", "jeans"],
    charts: {
      tshirt: [
        { size: "S", chest: 37.5, shoulder: 16.8, waist: 32 },
        { size: "M", chest: 39.5, shoulder: 17.4, waist: 34 },
        { size: "L", chest: 41.5, shoulder: 18.1, waist: 36 },
        { size: "XL", chest: 43.5, shoulder: 18.8, waist: 38 },
        { size: "XXL", chest: 45.5, shoulder: 19.5, waist: 40 },
      ],
      shirt: [
        { size: "S", chest: 38.5, shoulder: 16.9, waist: 34 },
        { size: "M", chest: 40.5, shoulder: 17.6, waist: 36 },
        { size: "L", chest: 42.5, shoulder: 18.3, waist: 38 },
        { size: "XL", chest: 44.5, shoulder: 19.0, waist: 40 },
        { size: "XXL", chest: 46.5, shoulder: 19.7, waist: 42 },
      ],
      jeans: stdJeans(0, 38),
    },
  },
  {
    slug: "bewakoof",
    name: "Bewakoof",
    region: "India",
    country: "India",
    origin: "Indian D2C Relaxed",
    cutStyle: "Generous boxy Indian street fit",
    fabricNote: "Cuts run ~2″ wider in chest than European labels; size down for fitted look.",
    categories: ["tshirt", "jeans"],
    charts: {
      tshirt: [
        { size: "S", chest: 40.0, shoulder: 17.5, waist: 36 },
        { size: "M", chest: 42.0, shoulder: 18.3, waist: 38 },
        { size: "L", chest: 44.0, shoulder: 19.0, waist: 40 },
        { size: "XL", chest: 46.5, shoulder: 19.8, waist: 42.5 },
        { size: "XXL", chest: 49.0, shoulder: 20.6, waist: 45 },
      ],
      jeans: stdJeans(1.0, 38),
    },
  },
  {
    slug: "fabindia",
    name: "Fabindia",
    region: "India",
    country: "India",
    origin: "Indian Handloom & Ethnic",
    cutStyle: "Breathable comfort cut for non-stretch cotton & linen",
    fabricNote: "Pure woven fabrics have zero elastane; needs +2.5–3.5″ ease for comfort & wash allowance.",
    categories: ["kurta", "shirt"],
    charts: {
      kurta: [
        { size: "XS", euLabel: "36", chest: 38.5, shoulder: 16.5, waist: 36, hip: 39 },
        { size: "S", euLabel: "38", chest: 40.0, shoulder: 17.2, waist: 38, hip: 41 },
        { size: "M", euLabel: "40", chest: 42.0, shoulder: 17.8, waist: 40, hip: 43 },
        { size: "L", euLabel: "42", chest: 44.5, shoulder: 18.6, waist: 42.5, hip: 45.5 },
        { size: "XL", euLabel: "44", chest: 47.0, shoulder: 19.4, waist: 45, hip: 48 },
        { size: "XXL", euLabel: "46", chest: 49.5, shoulder: 20.2, waist: 47.5, hip: 50.5 },
      ],
      shirt: [
        { size: "S", euLabel: "38", chest: 40.0, shoulder: 17.2, waist: 37 },
        { size: "M", euLabel: "40", chest: 42.0, shoulder: 17.9, waist: 39 },
        { size: "L", euLabel: "42", chest: 44.5, shoulder: 18.7, waist: 41.5 },
        { size: "XL", euLabel: "44", chest: 47.0, shoulder: 19.5, waist: 44 },
      ],
    },
  },
  {
    slug: "manyavar",
    name: "Manyavar",
    region: "India",
    country: "India",
    origin: "Indian Festive Ethnic",
    cutStyle: "Structured occasion-wear kurta grading",
    fabricNote: "Numeric Indian chest tags (38–46) with structured shoulders and straight hem.",
    categories: ["kurta"],
    charts: {
      kurta: [
        { size: "S (38)", euLabel: "38", chest: 40.5, shoulder: 17.3, waist: 38, hip: 41 },
        { size: "M (40)", euLabel: "40", chest: 42.5, shoulder: 18.0, waist: 40, hip: 43 },
        { size: "L (42)", euLabel: "42", chest: 44.5, shoulder: 18.7, waist: 42, hip: 45 },
        { size: "XL (44)", euLabel: "44", chest: 46.5, shoulder: 19.4, waist: 44, hip: 47 },
        { size: "XXL (46)", euLabel: "46", chest: 49.0, shoulder: 20.1, waist: 46.5, hip: 49.5 },
      ],
    },
  },
  {
    slug: "allen-solly",
    name: "Allen Solly",
    region: "India",
    country: "India",
    origin: "Indian Smart Casual",
    cutStyle: "Collar-graded smart casual & Friday dressing block",
    fabricNote: "Numeric collar tags (38–44) correspond to S–XL with balanced Indian shoulder slope.",
    categories: ["shirt", "tshirt", "jeans"],
    charts: {
      shirt: [
        { size: "38 (S)", euLabel: "15″ Neck", chest: 39.5, shoulder: 17.2, waist: 35.5 },
        { size: "40 (M)", euLabel: "15.5″ Neck", chest: 41.5, shoulder: 17.9, waist: 37.5 },
        { size: "42 (L)", euLabel: "16″ Neck", chest: 43.5, shoulder: 18.6, waist: 39.5 },
        { size: "44 (XL)", euLabel: "16.5″ Neck", chest: 46.0, shoulder: 19.4, waist: 42 },
      ],
      tshirt: [
        { size: "S", chest: 38.5, shoulder: 17.0, waist: 33.5 },
        { size: "M", chest: 40.5, shoulder: 17.7, waist: 35.5 },
        { size: "L", chest: 42.5, shoulder: 18.4, waist: 37.5 },
        { size: "XL", chest: 45.0, shoulder: 19.2, waist: 40 },
      ],
      jeans: stdJeans(0.5, 38),
    },
  },
  {
    slug: "louis-philippe",
    name: "Louis Philippe",
    region: "India",
    country: "India",
    origin: "Indian Executive Tailored",
    cutStyle: "Crisp formal executive collar & chest grading",
    fabricNote: "Precision neck + chest fit; Athplay slim shirts taper sharply at the waist.",
    categories: ["shirt", "jeans"],
    charts: {
      shirt: [
        { size: "38 (S)", euLabel: "15″ Neck", chest: 39.5, shoulder: 17.1, waist: 35 },
        { size: "40 (M)", euLabel: "15.5″ Neck", chest: 41.5, shoulder: 17.8, waist: 37 },
        { size: "42 (L)", euLabel: "16.5″ Neck", chest: 44.0, shoulder: 18.6, waist: 39.5 },
        { size: "44 (XL)", euLabel: "17″ Neck", chest: 46.5, shoulder: 19.4, waist: 42 },
      ],
      jeans: stdJeans(0.5, 38),
    },
  },
  {
    slug: "raymond",
    name: "Raymond",
    region: "India",
    country: "India",
    origin: "Indian Classic Tailoring",
    cutStyle: "Traditional generous formal shirt & trouser drape",
    fabricNote: "Garment chest runs ~1″ fuller than slim D2C labels for breathable office wear.",
    categories: ["shirt", "jeans"],
    charts: {
      shirt: [
        { size: "39 (S)", euLabel: "39", chest: 42.0, shoulder: 17.8, waist: 38 },
        { size: "40 (M)", euLabel: "40", chest: 43.3, shoulder: 18.1, waist: 39.5 },
        { size: "42 (L)", euLabel: "42", chest: 45.5, shoulder: 18.7, waist: 42 },
        { size: "44 (XL)", euLabel: "44", chest: 48.0, shoulder: 19.3, waist: 44.5 },
      ],
      jeans: stdJeans(0.5, 38),
    },
  },
  {
    slug: "roadster",
    name: "Roadster (Myntra)",
    region: "India",
    country: "India",
    origin: "Indian Street Casual",
    cutStyle: "Relaxed everyday rugged denim & casual shirt cut",
    fabricNote: "Casual check shirts run roomy; standard tees align closely with H&M/Uniqlo.",
    categories: ["tshirt", "shirt", "jeans"],
    charts: {
      tshirt: [
        { size: "S", chest: 38.5, shoulder: 17.0, waist: 34 },
        { size: "M", chest: 40.5, shoulder: 17.7, waist: 36 },
        { size: "L", chest: 43.0, shoulder: 18.5, waist: 38.5 },
        { size: "XL", chest: 45.5, shoulder: 19.3, waist: 41 },
      ],
      shirt: [
        { size: "38 (S)", chest: 39.5, shoulder: 17.0, waist: 37 },
        { size: "40 (M)", chest: 42.3, shoulder: 17.8, waist: 39.8 },
        { size: "42 (L)", chest: 45.3, shoulder: 18.5, waist: 42.8 },
        { size: "44 (XL)", chest: 48.3, shoulder: 19.3, waist: 45.8 },
      ],
      jeans: stdJeans(0.5, 38),
    },
  },
  {
    slug: "biba",
    name: "Biba",
    region: "India",
    country: "India",
    origin: "Indian Women's Ethnic",
    cutStyle: "Numeric Indian ethnic sizing (32–42) with flared comfort ease",
    fabricNote: "Biba 34=M (bust 35–36″) and 36=L (bust 37–38″); pure cotton sets allow +2.5″ drape.",
    categories: ["kurta"],
    charts: {
      kurta: [
        { size: "32 (S)", euLabel: "IN 32", chest: 36.5, shoulder: 14.8, waist: 32, hip: 39 },
        { size: "34 (M)", euLabel: "IN 34", chest: 38.5, shoulder: 15.4, waist: 34, hip: 41 },
        { size: "36 (L)", euLabel: "IN 36", chest: 40.5, shoulder: 16.0, waist: 36, hip: 43 },
        { size: "38 (XL)", euLabel: "IN 38", chest: 42.5, shoulder: 16.6, waist: 38, hip: 45 },
        { size: "40 (XXL)", euLabel: "IN 40", chest: 44.5, shoulder: 17.2, waist: 40.5, hip: 47 },
        { size: "42 (3XL)", euLabel: "IN 42", chest: 47.0, shoulder: 17.8, waist: 43, hip: 50 },
      ],
    },
  },
  {
    slug: "westside",
    name: "Westside (Nuon / ETA)",
    region: "India",
    country: "India",
    origin: "Indian Department Store",
    cutStyle: "Tailored for average Indian proportions",
    fabricNote: "ETA leans relaxed linen/cotton; Nuon leans slim youth silhouettes.",
    categories: ["tshirt", "shirt", "kurta", "jeans"],
    charts: {
      tshirt: [
        { size: "S", chest: 38.5, shoulder: 17.0, waist: 33.5 },
        { size: "M", chest: 40.5, shoulder: 17.7, waist: 35.5 },
        { size: "L", chest: 42.5, shoulder: 18.4, waist: 37.5 },
        { size: "XL", chest: 45.0, shoulder: 19.2, waist: 40 },
      ],
      shirt: [
        { size: "S", chest: 39.5, shoulder: 17.1, waist: 35 },
        { size: "M", chest: 41.5, shoulder: 17.8, waist: 37 },
        { size: "L", chest: 43.5, shoulder: 18.5, waist: 39 },
        { size: "XL", chest: 46.0, shoulder: 19.3, waist: 41.5 },
      ],
      kurta: [
        { size: "S", chest: 40.0, shoulder: 17.2, waist: 37.5, hip: 40.5 },
        { size: "M", chest: 42.0, shoulder: 17.9, waist: 39.5, hip: 42.5 },
        { size: "L", chest: 44.5, shoulder: 18.7, waist: 42, hip: 45 },
        { size: "XL", chest: 47.0, shoulder: 19.5, waist: 44.5, hip: 47.5 },
      ],
      jeans: stdJeans(0.5, 38),
    },
  },
];

export function inToCm(inches: number): number {
  return Math.round(inches * 2.54 * 10) / 10;
}

export function cmToIn(cm: number): number {
  return Math.round((cm / 2.54) * 10) / 10;
}

/**
 * Estimates body measurements in inches from height (cm), weight (kg), and build.
 */
export function estimateBodyMeasurements(
  heightCm: number,
  weightKg: number,
  build: BodyBuild = "average"
): BodyMeasurements {
  const h = Math.max(135, Math.min(215, heightCm || 172));
  const w = Math.max(35, Math.min(180, weightKg || 68));
  const bmi = w / ((h / 100) * (h / 100));

  const buildChestOffset =
    build === "athletic" ? 1.2 : build === "broad" ? 1.8 : build === "lean" ? -0.8 : 0;
  const buildWaistOffset =
    build === "athletic" ? -0.8 : build === "broad" ? 1.4 : build === "lean" ? -1.0 : 0;
  const buildShoulderOffset =
    build === "athletic" ? 0.6 : build === "broad" ? 0.8 : build === "lean" ? -0.4 : 0;

  const chest = Math.round((27.5 + bmi * 0.45 + (h - 165) * 0.06 + buildChestOffset) * 2) / 2;
  const waist = Math.round((20.0 + bmi * 0.52 + (h - 165) * 0.03 + buildWaistOffset) * 2) / 2;
  const hip = Math.round((waist + 6.5 + (build === "lean" ? -0.5 : 0.5)) * 2) / 2;
  const shoulder = Math.round((14.2 + (chest - 32) * 0.52 + buildShoulderOffset) * 10) / 10;
  const sleeve = Math.round((21.5 + (h - 160) * 0.14) * 2) / 2;
  const inseam = Math.round((28.0 + (h - 160) * 0.19) * 2) / 2;

  return {
    heightCm: h,
    weightKg: w,
    chest: Math.max(28, Math.min(58, chest)),
    waist: Math.max(24, Math.min(54, waist)),
    hip: Math.max(30, Math.min(60, hip)),
    shoulder: Math.max(13, Math.min(24, shoulder)),
    sleeve: Math.max(18, Math.min(30, sleeve)),
    inseam: Math.max(25, Math.min(36, inseam)),
  };
}

function classifyZone(easeIn: number, idealEase: number): ZoneFit["status"] {
  const diff = easeIn - idealEase;
  if (diff < -1.8) return "Too Tight";
  if (diff < -0.6) return "Snug";
  if (diff <= 1.2) return "Spot-On";
  if (diff <= 2.6) return "Roomy";
  return "Too Loose";
}

function getIdealEase(category: GarmentCategory, fit: FitPreference) {
  if (category === "jeans") {
    return {
      waist: fit === "slim" ? 0.0 : fit === "regular" ? 0.5 : 1.5,
      hip: fit === "slim" ? 0.5 : fit === "regular" ? 1.5 : 2.5,
    };
  }
  if (category === "kurta") {
    return {
      chest: fit === "slim" ? 2.0 : fit === "regular" ? 3.5 : 5.0,
      shoulder: fit === "slim" ? 0.2 : fit === "regular" ? 0.5 : 0.9,
      waist: fit === "slim" ? 2.5 : fit === "regular" ? 4.5 : 6.0,
    };
  }
  if (category === "shirt") {
    return {
      chest: fit === "slim" ? 1.5 : fit === "regular" ? 2.8 : 4.2,
      shoulder: fit === "slim" ? 0.1 : fit === "regular" ? 0.4 : 0.8,
      waist: fit === "slim" ? 1.5 : fit === "regular" ? 3.0 : 4.5,
    };
  }
  return {
    chest: fit === "slim" ? 1.0 : fit === "regular" ? 2.2 : 4.0,
    shoulder: fit === "slim" ? 0.0 : fit === "regular" ? 0.4 : 0.9,
    waist: fit === "slim" ? 1.2 : fit === "regular" ? 2.5 : 4.5,
  };
}

export function recommendForBrand(
  brandSlug: string,
  category: GarmentCategory,
  body: BodyMeasurements,
  fit: FitPreference
): SizeRecommendation | null {
  const brand = BRANDS.find((b) => b.slug === brandSlug);
  if (!brand) return null;
  const chartRows = brand.charts[category];
  if (!chartRows || chartRows.length === 0) return null;

  const ideal = getIdealEase(category, fit);
  const chestVal = body.chest ?? 38;
  const waistVal = body.waist ?? 32;
  const hipVal = body.hip ?? waistVal + 7;
  const shoulderVal = body.shoulder ?? 17.4;
  const inseamVal = body.inseam ?? 31;

  const scored = chartRows.map((row) => {
    let penalty = 0;
    let totalWeight = 0;

    if (category === "jeans") {
      if (row.waist !== undefined) {
        const target = waistVal + (ideal.waist ?? 0.5);
        const delta = row.waist - target;
        penalty += (delta < 0 ? Math.abs(delta) * 1.45 : Math.abs(delta)) * 0.7;
        totalWeight += 0.7;
      }
      if (row.hip !== undefined) {
        const target = hipVal + (ideal.hip ?? 1.5);
        const delta = row.hip - target;
        penalty += (delta < 0 ? Math.abs(delta) * 1.3 : Math.abs(delta)) * 0.3;
        totalWeight += 0.3;
      }
    } else {
      if (row.chest !== undefined) {
        const target = chestVal + (ideal.chest ?? 2.2);
        const delta = row.chest - target;
        penalty += (delta < 0 ? Math.abs(delta) * 1.35 : Math.abs(delta)) * 0.6;
        totalWeight += 0.6;
      }
      if (row.shoulder !== undefined) {
        const target = shoulderVal + (ideal.shoulder ?? 0.4);
        const delta = row.shoulder - target;
        penalty += (delta < 0 ? Math.abs(delta) * 1.4 : Math.abs(delta)) * 0.25;
        totalWeight += 0.25;
      }
      if (row.waist !== undefined) {
        const target = waistVal + (ideal.waist ?? 2.5);
        const delta = row.waist - target;
        penalty += (delta < 0 ? Math.abs(delta) * 1.3 : Math.abs(delta) * 0.65) * 0.15;
        totalWeight += 0.15;
      }
    }

    const normalizedPenalty = totalWeight > 0 ? penalty / totalWeight : 5;
    return { row, penalty: normalizedPenalty };
  });

  scored.sort((a, b) => a.penalty - b.penalty);
  const best = scored[0];
  const next = scored[1] ?? scored[0];

  const confidence = Math.max(48, Math.min(98, Math.round(98 - best.penalty * 8.5)));

  const zones: ZoneFit[] = [];
  if (category === "jeans") {
    if (best.row.waist !== undefined) {
      const easeIn = Math.round((best.row.waist - waistVal) * 10) / 10;
      zones.push({
        zone: "Waist",
        bodyIn: waistVal,
        garmentIn: best.row.waist,
        easeIn,
        status: classifyZone(easeIn, ideal.waist ?? 0.5),
      });
    }
    if (best.row.hip !== undefined) {
      const easeIn = Math.round((best.row.hip - hipVal) * 10) / 10;
      zones.push({
        zone: "Hip",
        bodyIn: hipVal,
        garmentIn: best.row.hip,
        easeIn,
        status: classifyZone(easeIn, ideal.hip ?? 1.5),
      });
    }
    if (best.row.inseam !== undefined) {
      const easeIn = Math.round((best.row.inseam - inseamVal) * 10) / 10;
      zones.push({
        zone: "Inseam",
        bodyIn: inseamVal,
        garmentIn: best.row.inseam,
        easeIn,
        status: Math.abs(easeIn) <= 1 ? "Spot-On" : easeIn < -1 ? "Snug" : "Roomy",
      });
    }
  } else {
    if (best.row.chest !== undefined) {
      const easeIn = Math.round((best.row.chest - chestVal) * 10) / 10;
      zones.push({
        zone: "Chest",
        bodyIn: chestVal,
        garmentIn: best.row.chest,
        easeIn,
        status: classifyZone(easeIn, ideal.chest ?? 2.2),
      });
    }
    if (best.row.shoulder !== undefined) {
      const easeIn = Math.round((best.row.shoulder - shoulderVal) * 10) / 10;
      zones.push({
        zone: "Shoulder",
        bodyIn: shoulderVal,
        garmentIn: best.row.shoulder,
        easeIn,
        status: classifyZone(easeIn, ideal.shoulder ?? 0.4),
      });
    }
    if (best.row.waist !== undefined) {
      const easeIn = Math.round((best.row.waist - waistVal) * 10) / 10;
      zones.push({
        zone: "Waist",
        bodyIn: waistVal,
        garmentIn: best.row.waist,
        easeIn,
        status: classifyZone(easeIn, ideal.waist ?? 2.5),
      });
    }
  }

  const primaryZone = zones[0];
  let fitTag: SizeRecommendation["fitTag"] = "Spot-On Fit";
  if (primaryZone?.status === "Too Tight") fitTag = "Size Up Suggested";
  else if (primaryZone?.status === "Snug") fitTag = "Slightly Snug";
  else if (primaryZone?.status === "Roomy" || primaryZone?.status === "Too Loose")
    fitTag = "Relaxed Drape";

  const reason =
    category === "jeans"
      ? `${brand.name} ${best.row.size} measures ${best.row.waist}″ at the waist (${(
          (best.row.waist ?? waistVal) - waistVal
        ).toFixed(1)}″ ease over your ${waistVal}″ waist). ${brand.fabricNote}`
      : `${brand.name} ${best.row.size} gives ${(
          (best.row.chest ?? chestVal) - chestVal
        ).toFixed(1)}″ chest ease over your ${chestVal}″ chest for a ${fit} drape. ${brand.fabricNote}`;

  return {
    brandSlug: brand.slug,
    brandName: brand.name,
    region: brand.region,
    country: brand.country,
    origin: brand.origin,
    cutStyle: brand.cutStyle,
    category,
    recommendedSize: best.row.size,
    euLabel: best.row.euLabel,
    nextBestSize: next.row.size,
    confidence,
    fitTag,
    reason,
    zones,
    chartRows,
  };
}

export function recommendAcrossBrands(
  category: GarmentCategory,
  body: BodyMeasurements,
  fit: FitPreference,
  region?: BrandRegion | "All"
): SizeRecommendation[] {
  return BRANDS.filter((b) => !region || region === "All" || b.region === region)
    .map((b) => recommendForBrand(b.slug, category, body, fit))
    .filter((r): r is SizeRecommendation => r !== null);
}
