import type { Quiz } from "@/types";
import { apiClient } from "./client";
import { getQuestion } from "./question";

export function getQuizzes() {
  return apiClient<Quiz[]>("/quizzes");
}

export function getQuiz(id: string) {
  return apiClient<Quiz>(`/quizzes/${id}`);
}

/** Loads the questions of a quiz, in the order defined by `questionIds`. */
export function getQuizQuestions(quiz: Pick<Quiz, "questionIds">) {
  return Promise.all(quiz.questionIds.map((id) => getQuestion(id)));
}
