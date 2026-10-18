import Link from "next/link";
import { careerCategories } from "@/data/careers";

type CareerPageProps = {
  params: Promise<{
    career: string;
  }>;
};

export default async function CareerPage({
  params,
}: CareerPageProps) {
  const { career } = await params;

  const careerData = careerCategories.find(
    (item) => item.id === career
  );

  if (!careerData) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold text-slate-950">
            Career not found
          </h1>

          <p className="mt-4 text-slate-600">
            We could not find the career you are looking for.
          </p>

          <Link
            href="/careers"
            className="mt-8 inline-flex rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            Back to Careers
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-b from-indigo-50 to-white">
        <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20 lg:px-8">
          <Link
            href="/careers"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            ← Back to Careers
          </Link>

          <div className="mt-10">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 text-2xl font-bold text-white">
              {careerData.name.charAt(0)}
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              {careerData.name}
            </h1>

            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
              {careerData.overview}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-950">
                Skills you need
              </h2>

              <div className="mt-6 flex flex-wrap gap-3">
                {careerData.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-950">
                What you may do
              </h2>

              <ul className="mt-6 space-y-4">
                {careerData.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-slate-600"
                  >
                    <span className="mt-1 text-indigo-600">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              Learning roadmap
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
              How you can start learning
            </h2>

            <div className="mt-8 space-y-6">
              {careerData.learning.map((step, index) => (
                <div key={step} className="flex gap-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-600 font-bold text-white">
                    {index + 1}
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-950">
                      Step {index + 1}
                    </h3>

                    <p className="mt-1 text-slate-600">
                      {step}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 border-t border-slate-200 pt-8">
              <h3 className="text-xl font-bold text-slate-950">
                Ready to start learning?
              </h3>

              <p className="mt-2 text-slate-600">
                Start a learning roadmap designed to help you build the
                knowledge and skills needed for this career field.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/careers/${careerData.id}/learn`}
                  className="inline-flex justify-center rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
                >
                  Start Learning
                </Link>

                <Link
                  href="/assessment"
                  className="inline-flex justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Retake Assessment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}