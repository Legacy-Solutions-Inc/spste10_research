import { describe, expect, it } from "vitest";
import { withoutBodySides } from "@/lib/bodySide";

// A photo can't reliably show whether a body part is the left or the right
// one, so a photo description never names a Body side, even when the AI does.

describe("removing Body sides from a photo description", () => {
  it.each([
    [
      "a side before a body part",
      "The image depicts a right hand resting on a soft surface.",
      "The image depicts a hand resting on a soft surface.",
    ],
    [
      "a side before a body part that then needs 'an'",
      "A small cut on a left ear and a right eye that is swollen.",
      "A small cut on an ear and an eye that is swollen.",
    ],
    [
      "a side before a longer name for a body part",
      "Swelling of the left upper arm and the right index finger.",
      "Swelling of the upper arm and the index finger.",
    ],
    [
      "a side at the start of a sentence",
      "Right forearm shows a deep cut. Left knee is grazed.",
      "Forearm shows a deep cut. Knee is grazed.",
    ],
    [
      "a named side of the body",
      "Bruising on the left side of the chest. The right side of the face is swollen.",
      "Bruising on one side of the chest. One side of the face is swollen.",
    ],
    [
      "a side someone is lying on",
      "The person is lying on their right side.",
      "The person is lying on their side.",
    ],
    [
      "a one-sided symptom",
      "A left-sided facial droop.",
      "A one-sided facial droop.",
    ],
    [
      "both sides named together",
      "Burns on the left and right hands, and on both the left and the right forearms.",
      "Burns on both hands, and on both forearms.",
    ],
    [
      "a hand-side position",
      "A car is on the right-hand side of the road.",
      "A car is on one side of the road.",
    ],
  ])("removes %s", (_, fromAI, expected) => {
    expect(withoutBodySides(fromAI)).toBe(expected);
  });

  it.each([
    ["no side", "A deep cut above one eyebrow, bleeding steadily."],
    [
      "left and right used in other senses",
      "Get help right away. The driver left the vehicle upright by the road.",
    ],
  ])("leaves a description with %s as it is", (_, description) => {
    expect(withoutBodySides(description)).toBe(description);
  });
});
