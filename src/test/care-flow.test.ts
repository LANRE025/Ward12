import { describe, expect, it, vi } from "vitest";
import { understandText } from "../lib/care-flow";

describe("Care text fallback", () => {
  it("uses the existing keyword mapper without an AI service", async () => {
    await expect(understandText("mild diarrhoea")).resolves.toEqual({
      conditionId: "mild_diarrhoea",
      aiSuggestedRoute: null,
    });
  });

  it("leaves unrecognized text unclassified", async () => {
    await expect(understandText("an unrecognized problem")).resolves.toEqual({
      conditionId: null,
      aiSuggestedRoute: null,
    });
  });

  it("retains the keyword fallback when an optional adapter fails", async () => {
    const adapter = vi.fn().mockRejectedValue(new Error("Unavailable"));
    await expect(understandText("mild diarrhoea", adapter)).resolves.toEqual({
      conditionId: "mild_diarrhoea",
      aiSuggestedRoute: null,
    });
  });
});