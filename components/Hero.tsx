export default function Hero() {
  return (
    <section className="overflow-hidden bg-gradient-to-b from-indigo-50 via-white to-white">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center rounded-full border border-indigo-200 bg-white px-4 py-2 text-sm font-semibold text-indigo-700 shadow-sm">
            Your AI-powered career companion
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-7xl">
            Discover Your Career.
            <span className="block text-indigo-600">
              Learn the Skills.
            </span>
            <span className="block">
              Build Your Future.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            CareerAI helps you discover career paths, understand the skills
            you need and build a personalised learning journey with AI.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:justify-center sm:gap-4">
            <a
                href="/assessment"
                className="rounded-xl bg-indigo-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
            >
                Find My Career
            </a>

            <a
                href="/careers"
                className="rounded-xl border border-slate-300 bg-white px-7 py-3.5 font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50"
            >
                Explore Careers
            </a>
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
            <p className="text-3xl font-bold text-indigo-600">AI</p>
            <p className="mt-2 text-sm font-medium text-slate-600">
              Personalised guidance
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
            <p className="text-3xl font-bold text-indigo-600">100+</p>
            <p className="mt-2 text-sm font-medium text-slate-600">
              Career paths
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
            <p className="text-3xl font-bold text-indigo-600">1</p>
            <p className="mt-2 text-sm font-medium text-slate-600">
              Personal learning journey
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}