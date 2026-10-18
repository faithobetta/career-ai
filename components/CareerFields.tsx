import CareerCard from "@/components/CareerCard";
import { careerCategories } from "@/data/careers";

export default function CareerFields() {
  return (
    <section id="careers" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Explore career fields
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            A career for every interest.
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Explore careers across different industries and discover
            opportunities that match your interests, strengths and goals.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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
  );
}