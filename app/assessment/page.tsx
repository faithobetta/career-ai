
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Question = {
  question: string;
  options: string[];
};

const questions: Question[] = [
  {
    question: "What type of activities do you enjoy most?",
    options: [
      "Helping people and improving their wellbeing",
      "Solving problems using technology",
      "Managing businesses and organising people",
      "Working with numbers and financial information",
      "Creating designs, stories or other creative work",
      "Discovering how the world works through science",
    ],
  },
  {
    question: "Which skill would you most like to use in your career?",
    options: [
      "Communication and supporting others",
      "Logical thinking and problem-solving",
      "Leadership and decision-making",
      "Numerical and analytical skills",
      "Creativity and imagination",
      "Practical and technical skills",
    ],
  },
  {
    question: "What kind of working environment appeals to you?",
    options: [
      "A hospital, clinic or healthcare setting",
      "An office or business environment",
      "A technology company or remote workplace",
      "A school, college or training centre",
      "A studio, media organisation or creative workplace",
      "Outdoors, a laboratory or a practical worksite",
    ],
  },
  {
    question: "What motivates you most at work?",
    options: [
      "Making a positive difference in people's lives",
      "Building products and solving difficult problems",
      "Growing a business or leading a team",
      "Understanding data and making informed decisions",
      "Expressing ideas and creating something original",
      "Learning new things and making discoveries",
    ],
  },
  {
    question: "Which task would you most enjoy?",
    options: [
      "Supporting someone who needs help",
      "Building a website or developing an application",
      "Planning a project and coordinating a team",
      "Preparing a budget or analysing financial records",
      "Designing content or creating a marketing campaign",
      "Conducting research or working on a practical project",
    ],
  },
];

export default function AssessmentPage() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [errorMessage, setErrorMessage] = useState("");

  function handleAnswer(option: string) {
    const updatedAnswers = [...answers];
    updatedAnswers[currentQuestion] = option;
    setAnswers(updatedAnswers);
    setErrorMessage("");
  }

  function handleNext() {
    if (!answers[currentQuestion]) {
      setErrorMessage("Please select an answer before continuing.");
      return;
    }

    setErrorMessage("");

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((previous) => previous + 1);
      return;
    }

    sessionStorage.setItem("careerAIAnswers", JSON.stringify(answers));
    router.push("/assessment/results");
  }

  function handlePrevious() {
    if (currentQuestion > 0) {
      setCurrentQuestion((previous) => previous - 1);
      setErrorMessage("");
    }
  }

  const question = questions[currentQuestion];
  const selectedAnswer = answers[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/dashboard"
          className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
        >
          ← Back to dashboard
        </Link>

        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            CareerAI assessment
          </p>

          <div className="mt-3 flex items-center justify-between gap-4">
            <h1 className="text-2xl font-bold text-slate-950 sm:text-3xl">
              Discover your career interests
            </h1>

            <span className="shrink-0 text-sm font-medium text-slate-500">
              {currentQuestion + 1} of {questions.length}
            </span>
          </div>

          <p className="mt-3 leading-7 text-slate-600">
            Answer these questions based on your interests, strengths and the
            type of work you would enjoy.
          </p>

          <div
            className="mt-8 h-2 overflow-hidden rounded-full bg-slate-100"
            role="progressbar"
            aria-label="Assessment progress"
            aria-valuemin={0}
            aria-valuemax={questions.length}
            aria-valuenow={currentQuestion + 1}
          >
            <div
              className="h-full rounded-full bg-indigo-600 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          <h2 className="mt-8 text-xl font-bold text-slate-900">
            {question.question}
          </h2>

          <div className="mt-5 space-y-3">
            {question.options.map((option) => {
              const isSelected = selectedAnswer === option;

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleAnswer(option)}
                  aria-pressed={isSelected}
                  className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left transition ${
                    isSelected
                      ? "border-indigo-600 bg-indigo-50 text-indigo-900"
                      : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-slate-50"
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      isSelected
                        ? "border-indigo-600 bg-indigo-600"
                        : "border-slate-300"
                    }`}
                  >
                    {isSelected && (
                      <span className="h-2 w-2 rounded-full bg-white" />
                    )}
                  </span>

                  <span className="text-sm font-medium leading-6">
                    {option}
                  </span>
                </button>
              );
            })}
          </div>

          {errorMessage && (
            <p role="alert" className="mt-4 text-sm text-red-600">
              {errorMessage}
            </p>
          )}

          <div className="mt-8 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              {currentQuestion === questions.length - 1
                ? "View my results"
                : "Next question"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
