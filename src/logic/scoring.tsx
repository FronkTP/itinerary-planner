// ----------------------
// Types
// ----------------------

export type Level = "low" | "medium" | "high";
export type Budget = "budget" | "mid" | "high";

export type UserProfile = {
  interests: {
    food: number;        // 0–5
    culture: number;
    nature: number;
    shopping: number;
    photo_view: number;
    family_kids: number;
    nightlife: number;
  };
  energyLevel: Level;
  walkingTolerance: Level;
  crowdTolerance: Level;
  budgetLevel: Budget;
};

export type Attraction = {
  id: string;
  name: string;
  zone: string;
  duration_minutes: number;
  open_time: string;   // "HH:MM"
  close_time: string;  // "HH:MM"
  best_time: "morning" | "afternoon" | "evening" | "any";
  energy: number;      // 1–5
  walk: number;        // 1–5
  crowd: number;       // 1–5
  price_level: number; // 1–3
  indoor: boolean;
  tags: string[];
};

// ----------------------
// Helpers: mapping levels
// ----------------------

function levelToValue(level: Level): number {
  switch (level) {
    case "low":
      return 1.5;
    case "medium":
      return 3;
    case "high":
      return 4.5;
    default:
      return 3;
  }
}

function budgetToValue(budget: Budget): number {
  switch (budget) {
    case "budget":
      return 1;
    case "mid":
      return 2;
    case "high":
      return 3;
    default:
      return 2;
  }
}

// ----------------------
// Tag → interest key mapping
// ----------------------

function tagToInterestKey(
  tag: string
): keyof UserProfile["interests"] | null {
  switch (tag) {
    case "food":
    case "market":
      return "food";

    case "museum":
    case "temple":
    case "shrine":
    case "history":
    case "culture":
      return "culture";

    case "park":
    case "nature":
    case "hike":
    case "waterfall":
    case "garden":
      return "nature";

    case "shopping":
    case "mall":
    case "arcade":
    case "fashion":
      return "shopping";

    case "view":
    case "photo":
    case "riverwalk":
    case "flowers":
      return "photo_view";

    case "family":
    case "kids":
      return "family_kids";

    case "nightlife":
      return "nightlife";

    default:
      return null;
  }
}

// ----------------------
// Sub-scores (0–1)
// ----------------------

// Interest: how well do tags match user interests?
export function computeInterestScore(
  attraction: Attraction,
  user: UserProfile
): number {
  let total = 0;
  let maxPossible = 0;

  for (const tag of attraction.tags) {
    const key = tagToInterestKey(tag);
    if (!key) continue;

    const interestWeight = user.interests[key]; // 0–5
    total += interestWeight;
    maxPossible += 5;
  }

  if (maxPossible === 0) {
    // no informative tags, neutral-ish
    return 0.3;
  }

  return total / maxPossible; // normalize to 0–1
}

// Generic matcher for 1–5 vs Level
function computePreferenceMatch(
  placeValue: number,   // 1–5
  userLevel: Level
): number {
  const userValue = levelToValue(userLevel); // ~1.5, 3, 4.5
  const diff = Math.abs(placeValue - userValue); // 0–4
  const maxDiff = 4;
  const score = 1 - diff / maxDiff; // 1 = perfect, 0 = worst
  return Math.max(0, Math.min(1, score));
}

export function computeEnergyScore(
  attraction: Attraction,
  user: UserProfile
): number {
  return computePreferenceMatch(attraction.energy, user.energyLevel);
}

export function computeWalkScore(
  attraction: Attraction,
  user: UserProfile
): number {
  return computePreferenceMatch(attraction.walk, user.walkingTolerance);
}

export function computeCrowdScore(
  attraction: Attraction,
  user: UserProfile
): number {
  return computePreferenceMatch(attraction.crowd, user.crowdTolerance);
}

export function computeBudgetScore(
  attraction: Attraction,
  user: UserProfile
): number {
  const userBudget = budgetToValue(user.budgetLevel); // 1–3
  const diff = Math.abs(attraction.price_level - userBudget); // 0–2
  const maxDiff = 2;
  const score = 1 - diff / maxDiff; // 1 = perfect, 0 = very off
  return Math.max(0, Math.min(1, score));
}

// ----------------------
// Combined score (0–1)
// ----------------------

export function computeAttractionScore(
  attraction: Attraction,
  user: UserProfile
): number {
  const interestScore = computeInterestScore(attraction, user);
  const energyScore = computeEnergyScore(attraction, user);
  const walkScore = computeWalkScore(attraction, user);
  const crowdScore = computeCrowdScore(attraction, user);
  const budgetScore = computeBudgetScore(attraction, user);

  // Weights – tweak if needed
  const score =
    0.4 * interestScore +
    0.2 * energyScore +
    0.15 * walkScore +
    0.1 * crowdScore +
    0.1 * budgetScore +
    0.05 * 1; // placeholder for future factors (e.g. indoor on rainy days)

  // clamp safety
  return Math.max(0, Math.min(1, score));
}

// ----------------------
// Ranking helper
// ----------------------

export function rankAttractions(
  attractions: Attraction[],
  user: UserProfile
): (Attraction & { score: number })[] {
  return attractions
    .map((a) => ({
      ...a,
      score: computeAttractionScore(a, user),
    }))
    .sort((a, b) => b.score - a.score);
}
