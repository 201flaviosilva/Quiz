import db from "./db.json";

type Localized = { pt: string; en: string };

const categoryIds = db.categories.map((category) => category.id);
const questionIds = db.questions.map((question) => question.id);
const difficulties = ["easy", "medium", "hard"];

function expectLocalized(text: Localized) {
  expect(text.pt.trim()).not.toBe("");
  expect(text.en.trim()).not.toBe("");
}

function expectUnique(ids: string[]) {
  expect(new Set(ids).size).toBe(ids.length);
}

describe("db.json", () => {
  it("has unique ids in every collection", () => {
    expectUnique(categoryIds);
    expectUnique(db.quizzes.map((quiz) => quiz.id));
    expectUnique(questionIds);
  });

  describe.each(db.categories)("category $id", (category) => {
    it("has a name in every language", () => {
      expectLocalized(category.name);
    });
  });

  describe.each(db.quizzes)("quiz $id", (quiz) => {
    it("has a title and description in every language", () => {
      expectLocalized(quiz.title);
      expectLocalized(quiz.description);
    });

    it("belongs to an existing category and has a valid difficulty", () => {
      expect(categoryIds).toContain(quiz.categoryId);
      expect(difficulties).toContain(quiz.difficulty);
    });

    it("references existing questions without duplicates", () => {
      expect(quiz.questionIds.length).toBeGreaterThan(0);
      expectUnique(quiz.questionIds);
      quiz.questionIds.forEach((id) => expect(questionIds).toContain(id));
    });
  });

  describe.each(db.questions)("question $id", (question) => {
    it("has the question and every option in every language", () => {
      expectLocalized(question.question);
      question.options.forEach((option) => expectLocalized(option.text));
    });

    it("belongs to an existing category and has a valid difficulty", () => {
      expect(categoryIds).toContain(question.categoryId);
      expect(difficulties).toContain(question.difficulty);
    });

    it("has at least two unique options and one of them is correct", () => {
      const optionIds = question.options.map((option) => option.id);

      expect(optionIds.length).toBeGreaterThanOrEqual(2);
      expectUnique(optionIds);
      expect(optionIds).toContain(question.correctOptionId);
    });
  });
});
