
"use client";

import { useEffect, useState } from "react";
import { getPracticalProjectForStage } from "@/data/stagePracticalProjects";

type PracticalAssignmentProps = {
  careerId: string;
  careerName: string;
  stageNumber: number;
  stageTitle: string;
};

export default function PracticalAssignment({
  careerId,
  careerName,
  stageNumber,
  stageTitle,
}: PracticalAssignmentProps) {
  const project = getPracticalProjectForStage(careerId, stageNumber);
  const storageKey = `careerAIProject-${careerId}-${stageNumber}`;

  const [draft, setDraft] = useState("");
  const [completedItems, setCompletedItems] = useState<number[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [saveMessage, setSaveMessage] = useState("Loading your project draft");
  const [showExample, setShowExample] = useState(false);

  const deliverables = project?.deliverables ?? [];

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);

      if (saved) {
        const parsed = JSON.parse(saved);

        if (typeof parsed.draft === "string") {
          setDraft(parsed.draft);
        }

        if (Array.isArray(parsed.completedItems)) {
          setCompletedItems(
            parsed.completedItems.filter(
              (item: unknown) =>
                typeof item === "number" &&
                Number.isInteger(item) &&
                item >= 0 &&
                item < deliverables.length
            )
          );
        }
      }
    } catch {
      setSaveMessage("Your previous draft could not be loaded");
    }

    setIsLoaded(true);
  }, [storageKey, deliverables.length]);

  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({ draft, completedItems })
      );
      setSaveMessage("Draft saved in this browser");
    } catch {
      setSaveMessage("Unable to save your draft in this browser");
    }
  }, [draft, completedItems, isLoaded, storageKey]);

  function toggleDeliverable(index: number) {
    setCompletedItems((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  }

  if (!project) {
    return (
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-2xl font-bold text-slate-950">
          Practical assignment
        </h2>
        <p className="mt-3 leading-7 text-slate-600">
          A project for this career stage is not available yet. You can
          continue with the lesson and quiz.
        </p>
      </section>
    );
  }

  const progress =
    deliverables.length > 0
      ? Math.round((completedItems.length / deliverables.length) * 100)
      : 0;

  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="bg-gradient-to-br from-indigo-700 to-violet-700 p-6 text-white sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-indigo-100">
          Stage {stageNumber} practical project
        </p>
        <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
          {project.title}
        </h2>
        <p className="mt-3 leading-7 text-indigo-50">
          Apply what you have learned through a realistic task for your
          chosen career.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <span className="rounded-full bg-white/15 px-3 py-1.5 text-sm font-medium">
            {careerName}
          </span>
          <span className="rounded-full bg-white/15 px-3 py-1.5 text-sm font-medium">
            Stage {stageNumber} of 5
          </span>
        </div>
      </div>

      <div className="space-y-8 p-6 sm:p-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Project brief
          </p>
          <h3 className="mt-2 text-xl font-bold text-slate-950">
            The situation
          </h3>
          <p className="mt-3 leading-7 text-slate-600">
            {project.scenario}
          </p>

          <h3 className="mt-6 text-lg font-bold text-slate-950">
            Your task
          </h3>
          <p className="mt-2 leading-7 text-slate-600">
            Use the knowledge from {stageTitle.toLowerCase()} to complete
            this project. Explain your decisions and develop a practical
            response to the situation.
          </p>

          <h3 className="mt-6 text-lg font-bold text-slate-950">
            Learning objective
          </h3>
          <p className="mt-2 leading-7 text-slate-600">
            {project.objective}
          </p>
        </div>

        <div>
          <h3 className="text-xl font-bold text-slate-950">
            Deliverables checklist
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Tick each requirement when you have addressed it in your
            response.
          </p>

          <div
            className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"
            role="progressbar"
            aria-label="Project deliverables progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <div
              className="h-full rounded-full bg-indigo-600 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="mt-2 text-sm font-semibold text-indigo-700">
            {completedItems.length} of {deliverables.length} complete
          </p>

          <div className="mt-4 space-y-3">
            {deliverables.map((item, index) => (
              <label
                key={item}
                className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50"
              >
                <input
                  type="checkbox"
                  checked={completedItems.includes(index)}
                  onChange={() => toggleDeliverable(index)}
                  disabled={!isLoaded}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                <span
                  className={`text-sm leading-6 ${
                    completedItems.includes(index)
                      ? "text-slate-500 line-through"
                      : "text-slate-700"
                  }`}
                >
                  {item}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-xl font-bold text-slate-950">
                Project workspace
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Write your response below. It will be saved in this
                browser automatically.
              </p>
            </div>
            <p className="text-xs text-slate-500" aria-live="polite">
              {isLoaded ? saveMessage : "Loading your project draft"}
            </p>
          </div>

          <label
            htmlFor={`project-draft-${careerId}-${stageNumber}`}
            className="mt-5 block text-sm font-semibold text-slate-800"
          >
            Your project response
          </label>

          <textarea
            id={`project-draft-${careerId}-${stageNumber}`}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={`1. The problem:\n\n2. My approach:\n\n3. My solution:\n\n4. Expected result:\n\n5. How I would evaluate success:`}
            rows={12}
            disabled={!isLoaded}
            className="mt-2 w-full rounded-2xl border border-slate-300 bg-white p-4 leading-7 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 disabled:bg-slate-100"
          />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-500">
              {draft.trim().length} characters written
            </p>
            <button
              type="button"
              onClick={() => setDraft("")}
              disabled={!draft || !isLoaded}
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Clear draft
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
          <button
            type="button"
            onClick={() => setShowExample((value) => !value)}
            aria-expanded={showExample}
            className="flex w-full items-center justify-between gap-4 text-left"
          >
            <span>
              <span className="block font-bold text-slate-950">
                Example project output
              </span>
              <span className="mt-1 block text-sm text-slate-600">
                See the type of work you could produce.
              </span>
            </span>
            <span className="shrink-0 text-sm font-semibold text-indigo-700">
              {showExample ? "Hide example" : "Show example"}
            </span>
          </button>

          {showExample && (
            <div className="mt-4 border-t border-indigo-200 pt-4">
              <p className="leading-7 text-slate-700">
                {project.exampleOutput}
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                This is a guide to the expected output, not a completed
                answer. Develop your own response.
              </p>
            </div>
          )}
        </div>

        <div>
          <h3 className="text-xl font-bold text-slate-950">
            Self-review criteria
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Review these points before considering your work finished.
          </p>
          <ul className="mt-4 space-y-3">
            {project.successCriteria.map((criterion) => (
              <li key={criterion} className="flex items-start gap-3">
                <span
                  className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700"
                  aria-hidden="true"
                >
                  ✓
                </span>
                <span className="text-sm leading-6 text-slate-700">
                  {criterion}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs leading-5 text-slate-500">
          Drafts and checklist progress are stored in this browser on this
          device. They are not synced to your account or submitted to
          Supabase. Clearing browser data or switching devices may remove
          or hide your saved work.
        </p>
      </div>
    </section>
  );
}
