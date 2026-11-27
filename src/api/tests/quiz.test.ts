import { API_URL } from "../client";
import { getQuizQuestions } from "../quiz";

describe("getQuizQuestions", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("requests each question and keeps the quiz order", async () => {
    const fetchMock = vi.fn((url: string) =>
      Promise.resolve(
        new Response(JSON.stringify({ id: url.split("/").pop() }), {
          status: 200,
        }),
      ),
    );
    vi.stubGlobal("fetch", fetchMock);

    const questions = await getQuizQuestions({
      questionIds: ["q3", "q1", "q2"],
    });

    expect(questions.map((question) => question.id)).toEqual([
      "q3",
      "q1",
      "q2",
    ]);
    expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([
      `${API_URL}/questions/q3`,
      `${API_URL}/questions/q1`,
      `${API_URL}/questions/q2`,
    ]);
  });

  it("returns an empty list for a quiz without questions", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    await expect(getQuizQuestions({ questionIds: [] })).resolves.toEqual([]);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects when a question cannot be loaded", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve(new Response("Not found", { status: 404 }))),
    );

    await expect(
      getQuizQuestions({ questionIds: ["missing"] }),
    ).rejects.toThrow("API error: 404");
  });
});
