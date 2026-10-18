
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
    stageNumber > careerData.learning.length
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

  const isCorrect = selectedAnswer === lesson.quiz.answer;
  const hasNextStage = stageNumber < careerData.learning.length;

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
              question: lesson.quiz.question,
              selectedAnswer,
              correctAnswer: lesson.quiz.answer,
              isCorrect,
            },
          ],
          isCorrect ? [] : [lesson.title]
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
          : "We could not save your quiz result. Please try again."
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-2xl">
        <Link
          href={`/careers/${career}/learn/${stageNumber}`}
          className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
        >
          ← Back to Lesson
        </Link>

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Stage {stageNumber} Quiz
          </p>

          <h1 className="mt-3 text-3xl font-bold text-slate-950">
            {lesson.title}
          </h1>

          <h2 className="mt-8 text-xl font-semibold leading-8 text-slate-900">
            {lesson.quiz.question}
          </h2>

          <div className="mt-6 space-y-3">
            {lesson.quiz.options.map((option) => {
              const isSelected = selectedAnswer === option;
              const showCorrect =
                submitted && option === lesson.quiz.answer;
              const showIncorrect =
                submitted && isSelected && !isCorrect;

              return (
                <button
                  key={option}
                  type="button"
                  disabled={submitted || isSaving}
                  onClick={() => setSelectedAnswer(option)}
                  className={`w-full rounded-xl border p-4 text-left transition ${
                    showCorrect
                      ? "border-green-500 bg-green-50 text-green-800"
                      : showIncorrect
                        ? "border-red-500 bg-red-50 text-red-800"
                        : isSelected
                          ? "border-indigo-500 bg-indigo-50 text-indigo-800"
                          : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {submitted && (
            <div
              className={`mt-6 rounded-xl p-4 ${
                isCorrect
                  ? "bg-green-50 text-green-800"
                  : "bg-red-50 text-red-800"
              }`}
            >
              {isCorrect
                ? "Correct! Your stage has been completed."
                : "Not quite. Review the correct answer and try again."}
            </div>
          )}

          {saveError && (
            <p className="mt-4 text-sm text-red-600">
              {saveError}
            </p>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            {!submitted ? (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!selectedAnswer || isSaving}
                className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSaving ? "Saving..." : "Submit Answer"}
              </button>
            ) : isCorrect && hasNextStage ? (
              <Link
                href={`/careers/${career}/learn/${stageNumber + 1}`}
                className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
              >
                Continue to Next Stage
              </Link>
            ) : isCorrect ? (
              <Link
                href={`/careers/${career}/learn`}
                className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
              >
                View Learning Roadmap
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setSelectedAnswer("");
                  setSubmitted(false);
                  setResultSaved(false);
                  setSaveError("");
                }}
                className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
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
