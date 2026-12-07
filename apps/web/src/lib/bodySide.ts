/**
 * Words that can follow "left" or "right" when it names a Body side: body
 * parts, and the words that come before one ("left upper arm", "right index
 * finger"). Anything else, such as "right away", is left alone.
 */
const SIDED_WORDS = [
  "ankle",
  "arm",
  "armpit",
  "brow",
  "buttock",
  "calf",
  "cheek",
  "chest",
  "collarbone",
  "ear",
  "elbow",
  "eye",
  "eyebrow",
  "eyelid",
  "feet",
  "finger",
  "flank",
  "foot",
  "forearm",
  "hand",
  "heel",
  "hip",
  "jaw",
  "knee",
  "leg",
  "limb",
  "nostril",
  "palm",
  "rib",
  "shin",
  "shoulder",
  "temple",
  "thigh",
  "thumb",
  "toe",
  "wrist",
  // Words that come before a body part.
  "big",
  "index",
  "inner",
  "little",
  "lower",
  "middle",
  "outer",
  "ring",
  "upper",
].join("|");

const BOTH_SIDES =
  /\b(?:both\s+)?(?:the\s+)?(?:left|right)\s+and\s+(?:the\s+)?(?:left|right)\s+/gi;
const ONE_SIDED = /\b(?:left|right)-sided\b/gi;
const THE_NAMED_SIDE = /\bthe\s+(?:left|right)(?:[\s-]hand)?\s+side\b/gi;
const A_NAMED_SIDE = /\b(?:left|right)(?:[\s-]hand)?\s+side\b/gi;
const SIDED_BODY_PART = new RegExp(
  `\\b(an?\\s+)?(left|right)\\s+((?:${SIDED_WORDS})s?)\\b`,
  "gi"
);

/** The replacement, starting with a capital if the text it replaces did. */
function inCaseOf(replaced: string, replacement: string): string {
  return /^[A-Z]/.test(replaced)
    ? replacement[0].toUpperCase() + replacement.slice(1)
    : replacement;
}

/**
 * A photo description with every Body side taken out: "a right hand" becomes
 * "a hand", and "the left side of the chest" becomes "one side of the chest".
 * A photo can't reliably show which side a body part is on, and a wrong side
 * misleads responders, so the description never names one even when the AI
 * does. Left and right in other senses ("right away") are kept.
 */
export function withoutBodySides(description: string): string {
  return description
    .replace(BOTH_SIDES, (sides) => inCaseOf(sides, "both "))
    .replace(ONE_SIDED, (sided) => inCaseOf(sided, "one-sided"))
    .replace(THE_NAMED_SIDE, (side) => inCaseOf(side, "one side"))
    .replace(A_NAMED_SIDE, (side) => inCaseOf(side, "side"))
    .replace(SIDED_BODY_PART, (found, article: string | undefined, _, part) => {
      if (!article) return inCaseOf(found, part);
      return inCaseOf(article, /^[aeiou]/i.test(part) ? "an " : "a ") + part;
    });
}
