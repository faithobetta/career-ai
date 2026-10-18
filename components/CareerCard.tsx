import Link from "next/link";

type CareerCardProps = {
  id: string;
  name: string;
  description: string;
};

export default function CareerCard({
  id,
  name,
  description,
}: CareerCardProps) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-lg font-bold text-indigo-600">
        {name.charAt(0)}
      </div>

      <h3 className="mt-5 text-xl font-bold text-slate-900">
        {name}
      </h3>

      <p className="mt-3 text-sm leading-6 text-slate-600">
        {description}
      </p>

      <Link
        href={`/careers/${id}`}
        className="mt-5 inline-block text-sm font-semibold text-indigo-600 group-hover:text-indigo-700"
      >
        Explore careers →
      </Link>
    </div>
  );
}