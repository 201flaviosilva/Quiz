import type { LocalizedText } from "@/types";
import { getLocalizedText } from "../localization";

const text: LocalizedText = { pt: "Olá", en: "Hello" };

describe("getLocalizedText", () => {
  it.each([
    ["pt", "Olá"],
    ["en", "Hello"],
    ["pt-PT", "Olá"],
    ["pt-BR", "Olá"],
    ["en-US", "Hello"],
    ["PT", "Olá"],
  ])("returns the text for %s", (language, expected) => {
    expect(getLocalizedText(text, language)).toBe(expected);
  });

  it.each(["fr", "es-ES", "", "toString"])(
    "falls back to English for unsupported language %j",
    (language) => {
      expect(getLocalizedText(text, language)).toBe("Hello");
    },
  );
});
