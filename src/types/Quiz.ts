import type { LocalizedText } from "./LocalizedText";
import type { Difficulty } from "./Question";

export type Quiz = {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  categoryId: string;
  difficulty: Difficulty;
  /** Ordered ids of the questions in `/questions`. */
  questionIds: string[];
};
