
"use client";

import { useEffect, useState } from "react";
import {
  getLessonProgress,
  saveLessonProgress,
} from "@/lib/supabase/career";

type LessonSection = {
  heading: string;
  content: string;
};

type LessonExperienceProps = {
  careerId: string;
  careerName: string;
  stageNumber: number;
  totalStages: number;
  lesson: {
    title: string;
    introduction: string;
    sections: LessonSection[];
  };
  quizHref: string;
};

export default function LessonExperience({
  careerId,
  careerName,
  stageNumber,
  totalStages,
  lesson,
  quizHref,
}: LessonExperienceProps) {
  const [activeSection, setActiveSection] = useState(0);
  const [reviewedSections, setReviewedSections] = useState<number[]>([]);
  const [showObjectives, setShowObjectives] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [saveMessage, setSaveMessage] = useState("");

  const sections = lesson.sections;
  const totalSections = sections.length;
  const currentSection = sections[activeSection];
  const reviewedCount = reviewedSections.length;

  const lessonProgress =
    totalSections > 0
      ? Math.round((reviewedCount / totalSections) * 100)
      : 0;

  const isCurrentSectionReviewed =
    reviewedSections.includes(activeSection);

  const allSectionsReviewed =
    totalSections > 0 && reviewedCount === totalSections;

  useEffect(() => {
    let isActive = true;

    async function loadProgress() {
      setIsLoaded(false);
      setSaveError("");
      setSaveMessage("");
      setActiveSection(0);
      setReviewedSections([]);

      try {
        const progress = await getLessonProgress(
          careerId,
          stageNumber
        );

        if (!isActive) {
          return;
        }

        if (progress) {
          const validReviewedSections = progress.reviewedSections.filter(
            (section) =>
              Number.isInteger(section) &&
              section >= 0 &&
              section < totalSections
          );

          setReviewedSections([...new Set(validReviewedSections)]);

          setActiveSection(
            Number.isInteger(progress.activeSection) &&
              progress.activeSection >= 0 &&
              progress.activeSection < totalSections
              ? progress.activeSection
              : 0
          );
        }
      } catch {
        if (isActive) {
          setSaveError(
            "We could not load your saved lesson progress. Your current session can still continue."
          );
        }
      } finally {
        if (isActive) {
          setIsLoaded(true);
        }
      }
    }

    loadProgress();

    return () => {
      isActive = false;
    };
  }, [careerId, stageNumber, totalSections]);

  useEffect(() => {
    if (!isLoaded) {
      return;
    }

    let isActive = true;

    const timeoutId = window.setTimeout(async () => {
      try {
        await saveLessonProgress(
          careerId,
          stageNumber,
          activeSection,
          reviewedSections
        );

        if (isActive) {
          setSaveError("");
          setSaveMessage("Progress saved");
        }
      } catch {
        if (isActive) {
          setSaveMessage("");
          setSaveError(
            "We could not save your lesson progress. Please check your connection and try again."
          );
        }
      }
    }, 600);

    return () => {
      isActive = false;
      window.clearTimeout(timeoutId);
    };
  }, [
    isLoaded,
    careerId,
    stageNumber,
    activeSection,
    reviewedSections,
  ]);

  function markSectionReviewed() {
    setReviewedSections((previous) =>
      previous.includes(activeSection)
        ? previous
        : [...previous, activeSection]
    );
  }

  function goToSection(index: number) {
    if (index < 0 || index >= totalSections) {
      return;
    }

    setActiveSection(index);
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              Your learning plan
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-950">
              Learn at your own pace
            </h2>

            <p className="mt-2 leading-7 text-slate-600">
              Work through each section, review the key ideas, and check
              your understanding before taking the quiz.
            </p>
          </div>

          <div className="shrink-0 rounded-2xl bg-indigo-50 px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Estimated structure
            </p>

            <p className="mt-1 font-semibold text-slate-900">
              {totalSections} learning sections
            </p>
          </div>
        </div>

        <div className="mt-7">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-semibold text-slate-700">
              Your review progress
            </p>

            <p className="text-sm font-semibold text-indigo-700">
              {lessonProgress}%
            </p>
          </div>

          <div
            className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-100"
            role="progressbar"
            aria-label="Lesson section review progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={lessonProgress}
          >
            <div
              className="h-full rounded-full bg-indigo-600 transition-all duration-300"
              style={{ width: `${lessonProgress}%` }}
            />
          </div>

          <p className="mt-2 text-sm text-slate-500">
            {reviewedCount} of {totalSections} sections reviewed
          </p>

          <p
            aria-live="polite"
            className="mt-2 text-sm text-slate-500"
          >
            {!isLoaded
              ? "Loading your saved progress..."
              : saveError || saveMessage}
          </p>
        </div>
      </section>

      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 p-6 sm:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
                Learning objectives
              </p>

              <h2 className="mt-2 text-xl font-bold text-slate-950">
                What you will explore
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowObjectives((value) => !value)}
              aria-expanded={showObjectives}
              className="self-start rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:self-center"
            >
              {showObjectives ? "Hide objectives" : "Show objectives"}
            </button>
          </div>

          {showObjectives && (
            <div className="mt-5 space-y-3">
              {sections.map((section, index) => {
                const isReviewed = reviewedSections.includes(index);

                return (
                  <button
                    key={`${section.heading}-${index}`}
                    type="button"
                    onClick={() => goToSection(index)}
                    className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition ${
                      activeSection === index
                        ? "border-indigo-300 bg-indigo-50"
                        : "border-slate-200 hover:border-indigo-200 hover:bg-slate-50"
                    }`}
                    aria-current={
                      activeSection === index ? "step" : undefined
                    }
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                        isReviewed
                          ? "bg-emerald-100 text-emerald-700"
                          : activeSection === index
                            ? "bg-indigo-600 text-white"
                            : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {isReviewed ? "✓" : index + 1}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-slate-900">
                        {section.heading}
                      </span>

                      <span className="mt-1 block text-sm text-slate-500">
                        {isReviewed
                          ? "Reviewed"
                          : activeSection === index
                            ? "Currently learning"
                            : "Select to study this section"}
                      </span>
                    </span>

                    <span className="pt-1 text-sm font-medium text-indigo-600">
                      {activeSection === index ? "Viewing" : "Open"}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {currentSection ? (
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                Stage {stageNumber} of {totalStages}
              </span>

              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                Section {activeSection + 1} of {totalSections}
              </span>

              {isCurrentSectionReviewed && (
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  Reviewed
                </span>
              )}
            </div>

            <h2 className="mt-5 text-2xl font-bold leading-tight text-slate-950 sm:text-3xl">
              {currentSection.heading}
            </h2>

            <div className="mt-6 rounded-2xl bg-slate-50 p-5 sm:p-6">
              <p className="whitespace-pre-line text-base leading-8 text-slate-700">
                {currentSection.content}
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-lg">
                  <span aria-hidden="true">💡</span>
                </span>

                <div>
                  <h3 className="font-bold text-slate-950">
                    Check your understanding
                  </h3>

                  <p className="mt-2 leading-7 text-slate-700">
                    Can you explain “{currentSection.heading}” in your own
                    words? Think of one way this idea could be useful in
                    {` ${careerName}`}.
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    You can also ask the AI Tutor below to explain this
                    section more simply or provide an example.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => goToSection(activeSection - 1)}
                disabled={activeSection === 0}
                className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous section
              </button>

              <button
                type="button"
                onClick={markSectionReviewed}
                disabled={isCurrentSectionReviewed || !isLoaded}
                className="rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 font-semibold text-emerald-800 transition hover:bg-emerald-100 disabled:cursor-default disabled:opacity-70"
              >
                {isCurrentSectionReviewed
                  ? "Section reviewed ✓"
                  : "Mark section as reviewed"}
              </button>

              <button
                type="button"
                onClick={() => goToSection(activeSection + 1)}
                disabled={activeSection === totalSections - 1}
                className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next section
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-8">
            <p className="text-slate-600">
              This lesson does not have any sections yet.
            </p>
          </div>
        )}
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
          Knowledge check
        </p>

        <h2 className="mt-2 text-2xl font-bold text-slate-950">
          Ready to test what you have learned?
        </h2>

        <p className="mt-3 leading-7 text-slate-600">
          Review the sections you need, then take the existing stage quiz.
          Your quiz results and stage completion will continue to be handled
          by CareerAI's current quiz and progress systems.
        </p>

        {allSectionsReviewed ? (
          <div className="mt-5 rounded-xl bg-emerald-50 p-4 text-sm leading-6 text-emerald-800">
            You have reviewed every section. You are ready to test your
            understanding.
          </div>
        ) : (
          <p className="mt-4 text-sm text-slate-500">
            You can take the quiz at any time. You do not need to mark every
            section as reviewed first.
          </p>
        )}

        <a
          href={quizHref}
          className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700 sm:w-auto"
        >
          Take Stage {stageNumber} Quiz
        </a>
      </section>
    </div>
  );
}
