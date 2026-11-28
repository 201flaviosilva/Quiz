import type { LocalizedText } from "./LocalizedText";

export type Difficulty = "easy" | "medium" | "hard";

export type QuestionOption = {
  id: string;
  text: LocalizedText;
};

export type Question = {
  id: string;
  categoryId: string;
  difficulty: Difficulty;
  question: LocalizedText;
  options: QuestionOption[];
  correctOptionId: string;
};
