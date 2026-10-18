"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type QuizResult = {
  id: string;
  career_id: string;
  stage_number: number;
  score: number;
  total_questions: number;
  weak_topics: string[] | null;
  created_at: string;
};

type DashboardQuizStatsProps = {
  careerId: string;
};

export default function DashboardQuizStats({
  careerId,
}: DashboardQuizStatsProps) {
  const [results, setResults] = useState<QuizResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    async function loadResults() {
      setIsLoading(true);
      setError("");

      try {
        const supabase = createClient();

        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError) {
          throw userError;
        }

        if (!user) {
          throw new Error("Please log in to view your quiz results.");
        }

        const { data, error: resultsError } = await supabase
          .from("quiz_results")
          .select(
            "id, career_id, stage_number, score, total_questions, weak_topics, created_at"
          )
          .eq("user_id", user.id)
          .eq("career_id", careerId)
          .order("created_at", { ascending: false })
          .limit(10);

        if (resultsError) {
          throw resultsError;
        }

        if (isActive) {
          setResults((data ?? []) as QuizResult[]);
        }
      } catch (error) {
        if (isActive) {
          setError(
            error instanceof Error
              ? error.message
              : "We could not load your quiz results."
          );
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    loadResults();

    return () => {
      isActive = false;
    };
  }, [careerId]);

  const totalCorrect = results.reduce(
    (total, result) => total + result.score,
    0
  );

  const totalQuestions = results.reduce(
    (total, result) => total + result.total_questions,
    0
  );

  const averageScore =
    totalQuestions > 0
      ? Math.round((totalCorrect / totalQuestions) * 100)
      : 0;

  const weakTopics = Array.from(
    new Set(results.flatMap((result) => result.weak_topics ?? []))
  );

  return (
    <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
          Quiz performance
        </p>

        <h2 className="mt-2 text-2xl font-bold text-slate-950">
          Track your learning
        </h2>

        <p className="mt-2 leading-7 text-slate-600">
          Review your recent quiz scores and identify topics to practise.
        </p>
      </div>

      {isLoading ? (
        <p className="mt-6 text-sm text-slate-500">
          Loading your quiz results...
        </p>
      ) : error ? (
        <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      ) : results.length === 0 ? (
        <div className="mt-6 rounded-2xl bg-slate-50 p-6">
          <h3 className="font-semibold text-slate-900">
            No quiz attempts yet
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Complete a learning quiz to see your scores and practice areas
            here.
          </p>
        </div>
      ) : (
        <>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-indigo-50 p-5">
              <p className="text-sm text-slate-600">
                Recent attempts
              </p>

              <p className="mt-2 text-3xl font-bold text-indigo-700">
                {results.length}
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Maximum 10 shown
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-5">
              <p className="text-sm text-slate-600">
                Average score
              </p>

              <p className="mt-2 text-3xl font-bold text-slate-950">
                {averageScore}%
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-5">
              <p className="text-sm text-slate-600">
                Questions answered
              </p>

              <p className="mt-2 text-3xl font-bold text-slate-950">
                {totalQuestions}
              </p>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-bold text-slate-950">
              Recent quiz results
            </h3>

            <div className="mt-4 space-y-3">
              {results.map((result) => {
                const percentage =
                  result.total_questions > 0
                    ? Math.round(
                        (result.score / result.total_questions) * 100
                      )
                    : 0;

                return (
                  <div
                    key={result.id}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-semibold text-slate-900">
                        Stage {result.stage_number}
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        {new Date(
                          result.created_at
                        ).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-200">
                        <div
                          className="h-full rounded-full bg-indigo-600"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>

                      <p className="min-w-24 text-right text-sm font-semibold text-slate-900">
                        {result.score}/{result.total_questions} (
                        {percentage}%)
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {weakTopics.length > 0 && (
            <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <h3 className="font-bold text-amber-900">
                Topics to practise
              </h3>

              <p className="mt-2 text-sm leading-6 text-amber-800">
                Review these topics to strengthen your understanding.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {weakTopics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full bg-white px-3 py-2 text-sm font-medium text-amber-900"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}