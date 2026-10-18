const features = [
  {
    number: "01",
    title: "AI Career Coach",
    description:
      "Get personalised career guidance based on your interests, strengths, experience and goals.",
  },
  {
    number: "02",
    title: "Personalised Learning",
    description:
      "Follow a learning roadmap built around the skills and knowledge your chosen career requires.",
  },
  {
    number: "03",
    title: "Progress Tracking",
    description:
      "Track your lessons, skills, quizzes and projects as you develop.",
  },
  {
    number: "04",
    title: "Career Profile",
    description:
      "Build a profile showing your career interests, skills, learning progress and completed projects.",
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Everything in one place
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Your career journey, in one platform.
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            CareerAI combines career discovery, learning and progress tracking
            into one personalised experience.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.number}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100"
            >
              <span className="text-sm font-bold text-indigo-600">
                {feature.number}
              </span>

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}