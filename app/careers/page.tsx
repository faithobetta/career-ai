import Link from "next/link";
import CareerCard from "@/components/CareerCard";
import { careerCategories } from "@/data/careers";

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-b from-indigo-50 to-white">
        <div className="mx-auto max-w-7xl px-6 py-20 text-center sm:py-24 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Explore careers
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Find a career that fits you
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Explore different career fields and discover the skills,
            opportunities and learning paths available to you.
          </p>

          <Link
            href="/assessment"
            className="mt-8 inline-flex rounded-xl bg-indigo-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
          >
            Take Career Assessment
          </Link>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {careerCategories.map((career) => (
              <CareerCard
                key={career.id}
                id={career.id}
                name={career.name}
                description={career.description}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}