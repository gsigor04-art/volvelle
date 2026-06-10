import { describe, expect, it } from "vitest";
import {
  getAssociationForLetter,
  getMemoryAssociationLines,
  PLACEHOLDER,
} from "./associations.js";

describe("getAssociationForLetter", () => {
  it("returns agent for D", () => {
    expect(getAssociationForLetter("D", "agent")).toBe("Drácula");
  });

  it("returns null for unknown letters", () => {
    expect(getAssociationForLetter("Z", "agent")).toBeNull();
  });
});

describe("getMemoryAssociationLines", () => {
  it("maps each ring to its layer field", () => {
    const lines = getMemoryAssociationLines(["D", "P", "N", "C"]);

    expect(lines[0]).toMatchObject({ layer: "letter", text: "dormir" });
    expect(lines[1]).toMatchObject({ layer: "agent", text: "padeiro" });
    expect(lines[2]).toMatchObject({ layer: "action", text: "navegar" });
    expect(lines[3]).toMatchObject({ layer: "object", text: "copo" });
  });

  it("uses placeholder when a letter has no data", () => {
    const lines = getMemoryAssociationLines(["Z", "Z", "Z", "Z"]);
    lines.forEach((line) => {
      expect(line.text).toBe(PLACEHOLDER);
      expect(line.hasAssociation).toBe(false);
    });
  });
});
