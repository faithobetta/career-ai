
"use client";

import { use } from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { careerCategories } from "@/data/careers";
import { getCompletedStages } from "@/data/progress";

type LearningPageProps = {
  params: Promise<{
    career: string;
  }>;
};

export default function LearningPage({
  params,
}: LearningPageProps) {
  const { career } = use(params);

  const careerData = careerCategories.find(
    (item) => item.id === career
  );

  const [completedStages, setCompletedStages] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [progressError, setProgressError] = useState("");

  useEffect(() => {
    let isActive = true;

    async function loadProgress() {
      setIsLoading(true);
      setProgressError("");

      try {
        const stages = await getCompletedStages(career);

        if (isActive) {
          setCompletedStages(stages);
        }
      } catch (error) {
        if (isActive) {
          setProgressError(
            error instanceof Error
              ? error.message
              : "We could not load your learning progress."
          );
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    loadProgress();

    return () => {
      isActive = false;
    };
  }, [career]);

  if (!careerData) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-950">
            Career not found
          </h1>

          <p className="mt-3 text-slate-600">
            We could not find this career.
          </p>

          <Link
            href="/"
            className="mt-6 inline-flex rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  const totalStages = careerData.learning.length;

  const progressPercentage =
    totalStages > 0
      ? Math.round(
          (completedStages.length / totalStages) * 100
        )
      : 0;

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-b from-indigo-50 to-white">
        <div className="mx-auto max-w-5xl px-6 py-6 sm:py-8 lg:px-8">
          <div className="flex items-center justify-between border-b border-slate-200 pb-6">
            <Link
              href="/"
              className="text-xl font-bold tracking-tight text-slate-950"
            >
              Career<span className="text-indigo-600">AI</span>
            </Link>

            <Link
              href={`/careers/${careerData.id}`}
              className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              ← Back to {careerData.name}
            </Link>
          </div>

          <div className="py-10 sm:py-14">
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              Your learning journey
            </p>

            <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              Learn {careerData.name}
            </h1>

            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
              Follow this roadmap to build your knowledge and develop
              practical skills for a career in {careerData.name}.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="mb-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-indigo-600">
                  {totalStages} learning stages
                </p>

                <h2 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
                  Your roadmap
                </h2>
              </div>

              <p className="text-sm font-bold text-indigo-600">
                {isLoading ? "Loading..." : `${progressPercentage}% complete`}
              </p>
            </div>

            <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-indigo-600 transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>

            <p className="mt-2 text-sm text-slate-500">
              {isLoading
                ? "Loading your completed stages..."
                : `${completedStages.length} of ${totalStages} stages completed`}
            </p>

            {progressError && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                <p>{progressError}</p>

                <button
                  type="button"
                  onClick={() => {
                    setIsLoading(true);
                    setProgressError("");

                    getCompletedStages(career)
                      .then((stages) => {
                        setCompletedStages(stages);
                      })
                      .catch((error: unknown) => {
                        setProgressError(
                          error instanceof Error
                            ? error.message
                            : "We could not load your learning progress."
                        );
                      })
                      .finally(() => {
                        setIsLoading(false);
                      });
                  }}
                  className="mt-2 font-semibold underline"
                >
                  Try again
                </button>
              </div>
            )}
          </div>

          <div className="space-y-5">
            {careerData.learning.map((step, index) => {
              const stageNumber = index + 1;
              const isCompleted =
                completedStages.includes(stageNumber);

              return (
                <div
                  key={step}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex gap-5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-bold ${
                        isCompleted
                          ? "bg-green-600 text-white"
                          : "bg-indigo-600 text-white"
                      }`}
                    >
                      {isCompleted ? "✓" : stageNumber}
                    </div>

                    <div className="flex-1">
                      <p className="text-sm font-semibold text-indigo-600">
                        Stage {stageNumber}
                      </p>

                      <h3 className="mt-1 text-xl font-bold text-slate-950">
                        {step}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        Build your understanding of this area through
                        lessons, practical exercises and projects.
                      </p>

                      <Link
                        href={`/careers/${careerData.id}/learn/${stageNumber}`}
                        className="mt-5 inline-flex rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                      >
                        {isCompleted
                          ? "Review Stage"
                          : "Start Stage"}
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 rounded-2xl border border-indigo-100 bg-indigo-50 p-6">
            <h3 className="text-lg font-bold text-slate-950">
              Keep going
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Complete each stage and quiz to build your progress.
              Your learning journey will become more personalised as
              CareerAI develops.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
