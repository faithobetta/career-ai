
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import LogoutButton from "@/components/LogoutButton";
import DashboardQuizStats from "@/components/DashboardQuizStats";
import { careerCategories } from "@/data/careers";
import { getCompletedStages } from "@/data/progress";
import { createClient } from "@/lib/supabase/client";

export default function DashboardPage() {
  const [careerId, setCareerId] = useState<string | null>(null);
  const [completedStages, setCompletedStages] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [progressError, setProgressError] = useState("");
  const [userName, setUserName] = useState("");

  useEffect(() => {
    let isActive = true;

    async function loadDashboard() {
      setIsLoading(true);
      setProgressError("");

      const savedCareerId = localStorage.getItem(
        "careerAISelectedCareer"
      );

      if (!isActive) {
        return;
      }

      setCareerId(savedCareerId);

      if (!savedCareerId) {
        setCompletedStages([]);
        setIsLoading(false);
        return;
      }

      try {
        const stages = await getCompletedStages(savedCareerId);

        if (isActive) {
          setCompletedStages(
            Array.isArray(stages) ? stages : []
          );
        }
      } catch (error) {
        if (isActive) {
          setCompletedStages([]);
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

    void loadDashboard();

    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    const supabase = createClient();
    let isActive = true;

    async function loadUserName() {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (!isActive || userError || !user) {
        return;
      }

      const metadataName =
        typeof user.user_metadata?.full_name === "string"
          ? user.user_metadata.full_name.trim()
          : "";

      const emailName = user.email
        ? user.email.split("@")[0]
        : "";

      if (metadataName) {
        setUserName(metadataName);
      } else if (emailName) {
        setUserName(emailName);
      }

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("full_name")
        .eq("id", user.id)
        .maybeSingle();

      if (
        isActive &&
        !profileError &&
        typeof profile?.full_name === "string" &&
        profile.full_name.trim()
      ) {
        setUserName(profile.full_name.trim());
      }
    }

    void loadUserName();

    return () => {
      isActive = false;
    };
  }, []);

  const career = careerCategories.find(
    (item) => item.id === careerId
  );

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-slate-600">
          Loading your dashboard...
        </p>
      </main>
    );
  }

  if (!career) {
    return (
      <main className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-2xl font-bold text-indigo-600">
            C
          </div>

          <h1 className="mt-6 text-3xl font-bold text-slate-950">
            Welcome to CareerAI
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-slate-600">
            {userName ? `Hello, ${userName.split(/\s+/)[0]}! ` : ""}
            Complete your career assessment and choose a career to
            start building your personalised learning journey.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/assessment"
              className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
            >
              Take Assessment
            </Link>

            <Link
              href="/careers"
              className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
            >
              Explore Careers
            </Link>
          </div>

          <div className="mt-8">
            <LogoutButton />
          </div>
        </div>
      </main>
    );
  }

  const totalStages = career.learning.length;

  const validCompletedStages = completedStages.filter(
    (stageNumber) =>
      Number.isInteger(stageNumber) &&
      stageNumber >= 1 &&
      stageNumber <= totalStages
  );

  const uniqueCompletedStages = new Set(validCompletedStages);

  const progress =
    totalStages > 0
      ? Math.round(
          (uniqueCompletedStages.size / totalStages) * 100
        )
      : 0;

  const nextStage = career.learning.findIndex(
    (_, index) => !uniqueCompletedStages.has(index + 1)
  );

  const nextStageNumber =
    nextStage === -1 ? totalStages : nextStage + 1;

  const firstName = userName.trim().split(/\s+/)[0];

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-b from-indigo-50 to-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 py-14 sm:flex-row sm:items-start lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              Your CareerAI Dashboard
            </p>

            <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              Welcome back{firstName ? `, ${firstName}` : ""}! 👋
            </h1>

            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
              Continue building the knowledge and skills you need
              for your chosen career.
            </p>
          </div>

          <div className="shrink-0">
            <LogoutButton />
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {progressError && (
            <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <p>{progressError}</p>

              <p className="mt-1">
                Your selected career is still available, but
                progress may be incomplete until it can be loaded.
              </p>

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-2 font-semibold underline"
              >
                Reload dashboard
              </button>
            </div>
          )}

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm lg:col-span-2">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-indigo-600">
                    Selected career
                  </p>

                  <h2 className="mt-2 text-3xl font-bold text-slate-950">
                    {career.name}
                  </h2>

                  <p className="mt-3 max-w-xl leading-7 text-slate-600">
                    {career.description}
                  </p>
                </div>

                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-2xl font-bold text-indigo-600">
                  {career.name.charAt(0)}
                </div>
              </div>

              <div className="mt-8">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-700">
                    Learning progress
                  </p>

                  <p className="text-sm font-bold text-indigo-600">
                    {progress}%
                  </p>
                </div>

                <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-indigo-600 transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <p className="mt-2 text-sm text-slate-500">
                  {uniqueCompletedStages.size} of {totalStages}{" "}
                  stages completed
                </p>
              </div>

              <Link
                href={`/careers/${career.id}/learn`}
                className="mt-7 inline-flex rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
              >
                {progress === 100
                  ? "Review Learning"
                  : "Continue Learning"}
              </Link>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <p className="text-sm font-semibold text-indigo-600">
                Your progress
              </p>

              <div className="mt-6 space-y-6">
                <div>
                  <p className="text-3xl font-bold text-slate-950">
                    {uniqueCompletedStages.size}
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    Stages completed
                  </p>
                </div>

                <div className="border-t border-slate-200 pt-6">
                  <p className="text-3xl font-bold text-slate-950">
                    {totalStages}
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    Total learning stages
                  </p>
                </div>

                <div className="border-t border-slate-200 pt-6">
                  <p className="text-3xl font-bold text-indigo-600">
                    {progress}%
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    Overall progress
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
                Continue learning
              </p>

              <h2 className="mt-2 text-2xl font-bold text-slate-950">
                {progress === 100
                  ? "You completed the roadmap!"
                  : career.learning[nextStageNumber - 1]}
              </h2>

              <p className="mt-3 leading-7 text-slate-600">
                {progress === 100
                  ? "You have completed all the current learning stages for this career."
                  : "Continue with the next stage of your learning journey."}
              </p>

              {progress < 100 && (
                <Link
                  href={`/careers/${career.id}/learn/${nextStageNumber}`}
                  className="mt-6 inline-flex rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                >
                  Start Stage {nextStageNumber}
                </Link>
              )}
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
                Skills to develop
              </p>

              <h2 className="mt-2 text-2xl font-bold text-slate-950">
                Build your skills
              </h2>

              <div className="mt-6 flex flex-wrap gap-3">
                {career.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
                  Career profile
                </p>

                <h2 className="mt-2 text-2xl font-bold text-slate-950">
                  Explore your career
                </h2>

                <p className="mt-2 text-slate-600">
                  Review your career field, responsibilities and
                  learning roadmap.
                </p>
              </div>

              <Link
                href={`/careers/${career.id}`}
                className="inline-flex justify-center rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
              >
                View Career
              </Link>
            </div>
          </div>

          <DashboardQuizStats careerId={career.id} />
        </div>
      </section>
    </main>
  );
}
