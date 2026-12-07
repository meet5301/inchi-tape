import { SizeProfile } from "./sizing";

const STORAGE_KEY = "inchi_tape_presets_v2";
const ACTIVE_KEY = "inchi_tape_active_preset_v2";

export const DEFAULT_PROFILES: SizeProfile[] = [
  {
    id: "preset-primary",
    name: "Fit Preset 1 (38″ Chest)",
    relation: "Me",
    mode: "detailed",
    build: "average",
    fit: "regular",
    unit: "in",
    measurements: {
      heightCm: 174,
      weightKg: 71,
      chest: 38,
      waist: 32,
      hip: 39,
      shoulder: 17.5,
      sleeve: 24,
      inseam: 31,
    },
    updatedAt: "2026-12-01T10:00:00.000Z",
  },
  {
    id: "preset-secondary",
    name: "Fit Preset 2 (34″ Bust)",
    relation: "Other",
    mode: "quick",
    build: "lean",
    fit: "regular",
    unit: "in",
    measurements: {
      heightCm: 163,
      weightKg: 56,
      chest: 34,
      waist: 28,
      hip: 36.5,
      shoulder: 15.2,
      sleeve: 22,
      inseam: 29,
    },
    updatedAt: "2026-12-01T10:00:00.000Z",
  },
];

export function loadProfiles(): SizeProfile[] {
  if (typeof window === "undefined") return DEFAULT_PROFILES;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PROFILES));
      return DEFAULT_PROFILES;
    }
    const parsed = JSON.parse(raw) as SizeProfile[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_PROFILES;
  } catch {
    return DEFAULT_PROFILES;
  }
}

export function saveProfiles(profiles: SizeProfile[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
    window.dispatchEvent(new Event("inchi-profile-updated"));
  } catch {
    // ignore storage quota errors
  }
}

export function getActiveProfileId(): string {
  if (typeof window === "undefined") return DEFAULT_PROFILES[0].id;
  try {
    return window.localStorage.getItem(ACTIVE_KEY) || DEFAULT_PROFILES[0].id;
  } catch {
    return DEFAULT_PROFILES[0].id;
  }
}

export function setActiveProfileId(id: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ACTIVE_KEY, id);
    window.dispatchEvent(new Event("inchi-profile-updated"));
  } catch {
    // ignore
  }
}

export function getActiveProfile(): SizeProfile {
  const list = loadProfiles();
  const activeId = getActiveProfileId();
  return list.find((p) => p.id === activeId) || list[0];
}
