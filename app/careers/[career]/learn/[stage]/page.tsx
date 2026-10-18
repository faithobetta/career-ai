
import Link from "next/link";
import { careerCategories } from "@/data/careers";
import { getLearningContext } from "@/data/learningContext";
import AITutor from "@/components/AITutor";
import LessonExperience from "@/components/LessonExperience";
import PracticalAssignment from "@/components/PracticalAssignment";

type LessonPageProps = {
  params: Promise<{
    career: string;
    stage: string;
  }>;
};

export default async function LessonPage({
  params,
}: LessonPageProps) {
  const { career, stage } = await params;
  const stageNumber = Number(stage);

  const careerData = careerCategories.find(
    (item) => item.id === career
  );

  if (
    !careerData ||
    !Number.isInteger(stageNumber) ||
    stageNumber < 1 ||
    stageNumber > careerData.learning.length
  ) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <div className="max-w-lg text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-2xl font-bold text-indigo-700">
            !
          </div>

          <h1 className="mt-6 text-3xl font-bold text-slate-950">
            Lesson not found
          </h1>

          <p className="mt-3 leading-7 text-slate-600">
            We could not find this learning stage. Please return to the
            careers page and choose a valid learning path.
          </p>

          <Link
            href="/careers"
            className="mt-6 inline-flex rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
          >
            Back to Careers
          </Link>
        </div>
      </main>
    );
  }

  const learningContext = await getLearningContext(
    career,
    stageNumber
  );

  if (!learningContext) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <div className="max-w-lg text-center">
          <h1 className="text-3xl font-bold text-slate-950">
            Lesson unavailable
          </h1>

          <p className="mt-3 leading-7 text-slate-600">
            We could not load this lesson. Please return to the learning
            roadmap and try again.
          </p>

          <Link
            href={`/careers/${careerData.id}/learn`}
            className="mt-6 inline-flex rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
          >
            Back to Learning Roadmap
          </Link>
        </div>
      </main>
    );
  }

  const { lesson, currentStage, completedStages } = learningContext;

  const validCompletedStages = completedStages.filter(
    (number) =>
      Number.isInteger(number) &&
      number >= 1 &&
      number <= careerData.learning.length
  );

  const uniqueCompletedStages = Array.from(
    new Set(validCompletedStages)
  );

  const totalStages = careerData.learning.length;

  const stageProgress =
    totalStages > 0
      ? Math.round(
          (uniqueCompletedStages.length / totalStages) * 100
        )
      : 0;

  const quizHref = `/careers/${careerData.id}/learn/${stageNumber}/quiz`;

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-b from-indigo-50 via-white to-slate-50">
        <div className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
          <Link
            href={`/careers/${careerData.id}/learn`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-800"
          >
            <span aria-hidden="true">←</span>
            Back to Learning Roadmap
          </Link>

          <div className="mt-9 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-indigo-100 px-3 py-1.5 text-sm font-semibold text-indigo-700">
              Stage {currentStage.number} of {totalStages}
            </span>

            <span className="rounded-full bg-white px-3 py-1.5 text-sm font-medium text-slate-600 shadow-sm">
              {uniqueCompletedStages.length} stages completed
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            {lesson.title}
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            {lesson.introduction}
          </p>

          <div className="mt-8 max-w-xl">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-slate-700">
                Overall learning journey
              </p>

              <p className="text-sm font-semibold text-indigo-700">
                {stageProgress}%
              </p>
            </div>

            <div
              className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-200"
              role="progressbar"
              aria-label="Overall learning journey progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={stageProgress}
            >
              <div
                className="h-full rounded-full bg-indigo-600 transition-all duration-300"
                style={{ width: `${stageProgress}%` }}
              />
            </div>

            <p className="mt-2 text-sm text-slate-500">
              This progress reflects stages saved as completed, not the
              section reviews on this page.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-5xl space-y-10 px-6">
          <LessonExperience
            careerId={careerData.id}
            careerName={careerData.name}
            stageNumber={stageNumber}
            totalStages={totalStages}
            lesson={lesson}
            quizHref={quizHref}
          />

          <PracticalAssignment
            careerId={careerData.id}
            careerName={careerData.name}
            stageNumber={stageNumber}
            stageTitle={currentStage.title}
          />

          <AITutor
            career={learningContext.career}
            currentStage={learningContext.currentStage}
            lesson={learningContext.lesson}
            completedStages={learningContext.completedStages}
          />

          <div className="flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href={`/careers/${careerData.id}/learn`}
              className="inline-flex justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              View all stages
            </Link>

            {stageNumber < totalStages && (
              <Link
                href={`/careers/${careerData.id}/learn/${stageNumber + 1}`}
                className="inline-flex justify-center rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700"
              >
                Preview next stage
                <span className="ml-2" aria-hidden="true">
                  →
                </span>
              </Link>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
