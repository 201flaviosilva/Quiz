import { getQuestions } from "@/api";
import { LanguageSwitcher, LoadingQuery, ThemeToggle } from "@/components";
import { useLocalizedText } from "@/hooks";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

/**
 * This is a page only used for testing
 */

export function BeepPage() {
  const { t } = useTranslation();

  return (
    <div>
      <h1>{t("geral.loading")}</h1>
      <LanguageSwitcher />
      <ThemeToggle />
      <LoadingQuery />
      <Question />
    </div>
  );
}

function Question() {
  const localize = useLocalizedText();
  const {
    data: questions,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["questions"],
    queryFn: getQuestions,
  });

  useEffect(() => {
    getQuestions().then((data) => {
      console.log(data);
    });
  }, []);

  if (isLoading) return <p>A carregar...</p>;
  if (isError) return <p>Ocorreu um erro.</p>;

  return (
    <div>
      {questions?.map((question) => (
        <div key={question.id}>
          <h2>{localize(question.question)}</h2>
          <p>{question.difficulty}</p>
          <p>{question.categoryId}</p>
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            {question.options?.map((option) => (
              <p
                key={option.id}
                style={{
                  border:
                    question.correctOptionId === option.id
                      ? "1px solid green"
                      : "1px solid black",
                  padding: "4px",
                }}
              >
                {localize(option.text)}
              </p>
            ))}
          </div>{" "}
        </div>
      ))}
    </div>
  );
}
