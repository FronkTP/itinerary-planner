import type {
  Attraction,
  UserProfile,
} from "./scoring";
import { rankAttractions } from "./scoring";

// --------------------------------------------------
// Types
// --------------------------------------------------

export type ItineraryItem = {
  attraction: Attraction;
  startMinute: number; // minutes from midnight
  endMinute: number;
  score: number;
};

export type ItineraryDay = {
  dayIndex: number;
  zonesLabel: string;  // e.g. "minami" or "minami + castle"
  items: ItineraryItem[];
  totalMinutes: number;
  totalEnergy: number;
};

export type Itinerary = {
  days: ItineraryDay[];
};

// --------------------------------------------------
// Time helpers
// --------------------------------------------------

function timeStringToMinutes(time: string): number {
  const [hh, mm] = time.split(":").map(Number);
  return hh * 60 + mm;
}

export function minutesToTimeString(totalMinutes: number): string {
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

// --------------------------------------------------
// Constants
// --------------------------------------------------

const DAY_START_MINUTE = 9 * 60;   // 09:00
const DAY_END_MINUTE = 19 * 60;    // 19:00

const IN_ZONE_TRANSIT_MINUTES = 20;
const CROSS_ZONE_TRANSIT_MINUTES = 40;

// --------------------------------------------------
// Energy caps
// --------------------------------------------------

function getDailyEnergyCap(user: UserProfile): number {
  switch (user.energyLevel) {
    case "low":
      return 8;
    case "medium":
      return 12;
    case "high":
      return 16;
    default:
      return 12;
  }
}

// --------------------------------------------------
// Schedule attractions for a single day
//   - up to 2 zones per day
//   - 20 min transit inside zone
//   - 40 min transit when switching zones
// --------------------------------------------------

function scheduleDay(
  dayIndex: number,
  rankedAttractions: (Attraction & { score: number })[],
  user: UserProfile,
  usedIds: Set<string>
): ItineraryDay {
  let currentTime = DAY_START_MINUTE;
  const dailyEnergyCap = getDailyEnergyCap(user);

  const items: ItineraryItem[] = [];
  let totalEnergy = 0;

  const zonesToday = new Set<string>();

  for (const a of rankedAttractions) {
    if (usedIds.has(a.id)) continue;

    // If we already have 2 zones and this is a 3rd one, skip it
    if (zonesToday.size >= 2 && !zonesToday.has(a.zone)) {
      continue;
    }

    const open = timeStringToMinutes(a.open_time);
    const close = timeStringToMinutes(a.close_time);
    const duration = a.duration_minutes;

    // Decide transit time based on zone change
    let transitBuffer = 0;
    if (items.length > 0) {
      const lastZone = items[items.length - 1].attraction.zone;
      if (lastZone === a.zone) {
        transitBuffer = IN_ZONE_TRANSIT_MINUTES;
      } else {
        transitBuffer = CROSS_ZONE_TRANSIT_MINUTES;
      }
    }

    // earliest we can start (travel + opening time)
    const earliestStart = Math.max(currentTime + transitBuffer, open);
    const endTime = earliestStart + duration;

    // Check constraints
    if (endTime > close) continue;          // can't finish before they close
    if (endTime > DAY_END_MINUTE) continue; // can't go past end of day
    if (totalEnergy + a.energy > dailyEnergyCap) continue;

    // If we reach here, we can schedule this attraction
    items.push({
      attraction: a,
      startMinute: earliestStart,
      endMinute: endTime,
      score: a.score,
    });

    usedIds.add(a.id);
    totalEnergy += a.energy;
    zonesToday.add(a.zone);

    currentTime = endTime; // already included transit before this start

    if (currentTime >= DAY_END_MINUTE) {
      break;
    }
  }

  const totalMinutes =
    items.length > 0
      ? items[items.length - 1].endMinute - DAY_START_MINUTE
      : 0;

  const zonesLabel =
    zonesToday.size > 0 ? Array.from(zonesToday).join(" + ") : "unspecified";

  return {
    dayIndex,
    zonesLabel,
    items,
    totalMinutes,
    totalEnergy,
  };
}

// --------------------------------------------------
// Main generator
//   - uses global ranked list
//   - builds each day with up to 2 zones
// --------------------------------------------------

export function generateItinerary(
  user: UserProfile,
  attractions: Attraction[],
  numDays: number
): Itinerary {
  // 1. Rank everything by fit for this user
  const ranked = rankAttractions(attractions, user);

  const usedIds = new Set<string>();
  const days: ItineraryDay[] = [];

  for (let dayIndex = 0; dayIndex < numDays; dayIndex++) {
    const day = scheduleDay(dayIndex, ranked, user, usedIds);
    days.push(day);
  }

  return { days };
}
