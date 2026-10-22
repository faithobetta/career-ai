
"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { careerCategories } from "@/data/careers";
import { lessons } from "@/data/lessons";
import { completeStage } from "@/data/progress";
import { saveQuizResult } from "@/lib/supabase/career";

export default function QuizPage() {
  const params = useParams();
  const career = String(params.career);
  const stageNumber = Number(params.stage);

  const careerData = careerCategories.find(
    (item) => item.id === career
  );

  const existingLesson = lessons[career]?.[stageNumber - 1];
  const stageTitle = careerData?.learning[stageNumber - 1];

  const lesson =
    careerData && stageTitle
      ? existingLesson ?? {
          title: stageTitle,
          introduction: `Learn about ${stageTitle.toLowerCase()} and how it applies to a career in ${careerData.name}.`,
          sections: [
            {
              heading: "Understand the topic",
              content: `Explore the key ideas behind ${stageTitle.toLowerCase()} and understand why they are important in ${careerData.name}.`,
            },
            {
              heading: "Build your knowledge",
              content: `Develop your understanding of the skills, knowledge and responsibilities involved in ${careerData.name}.`,
            },
            {
              heading: "Apply what you learn",
              content: `Think about how you can apply what you have learned in a practical ${careerData.name} environment.`,
            },
          ],
          quiz: {
            question: `What is an important way to develop your knowledge of ${stageTitle.toLowerCase()}?`,
            options: [
              "Learn the concepts and practise applying them.",
              "Avoid learning the topic.",
              "Ignore practical experience.",
              "Stop developing your skills.",
            ],
            answer: "Learn the concepts and practise applying them.",
          },
        }
      : undefined;

  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [resultSaved, setResultSaved] = useState(false);

  if (
    !careerData ||
    !lesson ||
    !Number.isInteger(stageNumber) ||
    stageNumber < 1 ||
    stageNumber > (careerData?.learning.length ?? 0)
  ) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-950">
            Quiz not found
          </h1>

          <p className="mt-3 text-slate-600">
            We could not find this quiz.
          </p>

          <Link
            href={`/careers/${career}/learn`}
            className="mt-6 inline-flex rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white"
          >
            Back to Learning
          </Link>
        </div>
      </main>
    );
  }

  const validLesson = lesson;
  const validCareerData = careerData;

  const isCorrect = selectedAnswer === validLesson.quiz.answer;
  const hasNextStage =
    stageNumber < validCareerData.learning.length;

  async function handleSubmit() {
    if (!selectedAnswer || isSaving || submitted) {
      return;
    }

    setIsSaving(true);
    setSaveError("");

    try {
      if (!resultSaved) {
        await saveQuizResult(
          career,
          stageNumber,
          isCorrect ? 1 : 0,
          1,
          [
            {
              question: validLesson.quiz.question,
              selectedAnswer,
              correctAnswer: validLesson.quiz.answer,
              isCorrect,
            },
          ],
          isCorrect ? [] : [validLesson.title]
        );

        setResultSaved(true);
      }

      if (isCorrect) {
        await completeStage(career, stageNumber);
      }

      setSubmitted(true);
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : "Something went wrong while saving your quiz result."
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Link
          href={`/careers/${career}/learn`}
          className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
        >
          ← Back to Learning
        </Link>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm font-semibold text-indigo-600">
            Stage {stageNumber} Quiz
          </p>

          <h1 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
            {validLesson.title}
          </h1>

          <div className="mt-8">
            <p className="text-lg font-semibold text-slate-900">
              {validLesson.quiz.question}
            </p>

            <div className="mt-5 space-y-3">
              {validLesson.quiz.options.map((option) => {
                const isSelected = selectedAnswer === option;

                let optionStyle =
                  "border-slate-200 hover:border-indigo-300 hover:bg-indigo-50";

                if (isSelected) {
                  optionStyle =
                    "border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600";
                }

                if (submitted && option === validLesson.quiz.answer) {
                  optionStyle =
                    "border-green-600 bg-green-50 text-green-900";
                } else if (submitted && isSelected && !isCorrect) {
                  optionStyle =
                    "border-red-500 bg-red-50 text-red-900";
                }

                return (
                  <label
                    key={option}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${optionStyle} ${
                      submitted ? "cursor-default" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="quiz-answer"
                      value={option}
                      checked={isSelected}
                      disabled={submitted || isSaving}
                      onChange={() => setSelectedAnswer(option)}
                      className="mt-1 accent-indigo-600"
                    />

                    <span>{option}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {saveError && (
            <p
              role="alert"
              className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700"
            >
              {saveError}
            </p>
          )}

          {submitted && (
            <div
              className={`mt-6 rounded-xl p-4 ${
                isCorrect
                  ? "bg-green-50 text-green-800"
                  : "bg-amber-50 text-amber-900"
              }`}
              role="status"
            >
              <h2 className="font-bold">
                {isCorrect ? "Correct! Well done." : "Not quite yet."}
              </h2>

              <p className="mt-1 text-sm">
                {isCorrect
                  ? "Your quiz result has been saved, and this stage is complete."
                  : `The correct answer is: ${validLesson.quiz.answer}`}
              </p>
            </div>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {!submitted ? (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!selectedAnswer || isSaving}
                className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSaving ? "Saving..." : "Submit Answer"}
              </button>
            ) : isCorrect ? (
              <Link
                href={
                  hasNextStage
                    ? `/careers/${career}/learn/${stageNumber + 1}`
                    : `/dashboard`
                }
                className="rounded-xl bg-indigo-600 px-6 py-3 text-center font-semibold text-white transition hover:bg-indigo-700"
              >
                {hasNextStage ? "Continue to Next Stage" : "Return to Dashboard"}
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setSelectedAnswer("");
                  setSubmitted(false);
                  setSaveError("");
                }}
                className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
              >
                Try Again
              </button>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
