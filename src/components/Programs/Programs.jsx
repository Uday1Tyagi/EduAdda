import ProgramCard from "./ProgramCard";
import programs from "./programData";

export default function Programs() {
  return (
    <section className="bg-white py-24">

      <div className="mx-auto max-w-7xl px-8">

        <div className="mb-16 text-center">

          <span className="rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-600">
            Our Programs
          </span>

          <h2 className="mt-6 text-5xl font-extrabold text-gray-900">
            Learn What Matters
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
            Live online classes designed to help students learn,
            improve skills and build confidence.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {programs.map((program) => (
            <ProgramCard
              key={program.title}
              program={program}
            />
          ))}

        </div>

      </div>

    </section>
  );
}