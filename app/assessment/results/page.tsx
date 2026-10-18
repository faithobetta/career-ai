
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { careerMatching } from "@/data/careerMatching";
import { careerCategories } from "@/data/careers";
import { saveAssessmentResults } from "@/lib/supabase/assessment";
import { saveSelectedCareer } from "@/lib/supabase/career";

type CareerResult = {
  id: string;
  name: string;
  description: string;
  score: number;
  skills: string[];
};

export default function AssessmentResultsPage() {
  const router = useRouter();
  const [results, setResults] = useState<CareerResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [savingCareerId, setSavingCareerId] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState<"saving" | "saved" | "error">(
    "saving"
  );
  const [errorMessage, setErrorMessage] = useState("");
  const hasProcessedResults = useRef(false);

  useEffect(() => {
    if (hasProcessedResults.current) {
      return;
    }

    hasProcessedResults.current = true;

    async function processResults() {
      try {
        const storedAnswers = sessionStorage.getItem("careerAIAnswers");

        if (!storedAnswers) {
          setSaveStatus("error");
          setErrorMessage(
            "No assessment answers were found. Please take the assessment again."
          );
          return;
        }

        const answers: string[] = JSON.parse(storedAnswers);

        if (
          !Array.isArray(answers) ||
          answers.length === 0 ||
          !answers.every((answer) => typeof answer === "string")
        ) {
          throw new Error(
            "Your assessment answers are invalid. Please take the assessment again."
          );
        }

        const scoredCareers = careerCategories.map((career) => {
          const matchingAnswers = careerMatching[career.name] || [];

          const score = answers.reduce((total, answer) => {
            return total + (matchingAnswers.includes(answer) ? 1 : 0);
          }, 0);

          return {
            id: career.id,
            name: career.name,
            description: career.description,
            score,
            skills: career.skills,
          };
        });

        const sortedResults = scoredCareers
          .sort((a, b) => b.score - a.score)
          .slice(0, 5);

        setResults(sortedResults);

        await saveAssessmentResults({
          answers,
          recommendedCareers: sortedResults.map((career) => career.id),
        });

        setSaveStatus("saved");
      } catch (error) {
        setSaveStatus("error");
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "We could not save your assessment results. Please try again."
        );
      } finally {
        setIsLoading(false);
      }
    }

    void processResults();
  }, []);

  async function handleExploreCareer(careerId: string) {
    if (savingCareerId !== null) {
      return;
    }

    setSavingCareerId(careerId);
    setErrorMessage("");

    try {
      await saveSelectedCareer(careerId);

      localStorage.setItem("careerAISelectedCareer", careerId);

      router.push(`/careers/${careerId}`);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "We could not save your selected career. Please try again."
      );
      setSavingCareerId(null);
    }
  }

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
          <p className="mt-4 font-medium text-slate-700">
            Calculating and saving your career results...
          </p>
        </div>
      </main>
    );
  }

  if (results.length === 0) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <div className="max-w-lg text-center">
          <h1 className="text-3xl font-bold text-slate-950">
            No assessment results yet
          </h1>

          <p className="mt-3 text-slate-600">
            {errorMessage ||
              "Complete the assessment to discover your career matches."}
          </p>

          <Link
            href="/assessment"
            className="mt-6 inline-flex rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            Take Assessment
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Your CareerAI results
          </p>

          <h1 className="mt-3 text-3xl font-bold text-slate-950 sm:text-5xl">
            Careers that match you
          </h1>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Based on your answers, these career fields match your interests,
            strengths and preferences.
          </p>
        </div>

        {saveStatus === "saved" && (
          <div
            role="status"
            className="mx-auto mt-8 max-w-3xl rounded-xl border border-green-200 bg-green-50 px-5 py-4 text-sm text-green-800"
          >
            Your assessment results have been saved to your account.
          </div>
        )}

        {saveStatus === "error" && (
          <div
            role="alert"
            className="mx-auto mt-8 max-w-3xl rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700"
          >
            <p className="font-semibold">
              Your results could not be saved to Supabase.
            </p>
            <p className="mt-1">{errorMessage}</p>
          </div>
        )}

        {errorMessage && savingCareerId === null && saveStatus !== "error" && (
          <div
            role="alert"
            className="mx-auto mt-8 max-w-3xl rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700"
          >
            {errorMessage}
          </div>
        )}

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {results.map((career, index) => (
            <div
              key={career.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 font-bold text-indigo-600">
                  {career.name.charAt(0)}
                </div>

                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                  Match {index + 1}
                </span>
              </div>

              <h2 className="mt-5 text-xl font-bold text-slate-950">
                {career.name}
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {career.description}
              </p>

              <div className="mt-5">
                <p className="text-sm font-semibold text-slate-900">
                  Relevant skills
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {career.skills.slice(0, 4).map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => void handleExploreCareer(career.id)}
                disabled={savingCareerId !== null}
                className="mt-6 block w-full rounded-xl bg-indigo-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {savingCareerId === career.id
                  ? "Saving your career..."
                  : "Explore Career"}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/assessment"
            className="font-semibold text-indigo-600 hover:text-indigo-700"
          >
            Retake assessment
          </Link>
        </div>
      </div>
    </main>
  );
}
