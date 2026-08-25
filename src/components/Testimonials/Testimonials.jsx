"use client";

import TestimonialCard from "./TestimonialCard";
import { testimonials } from "./testimonialData";

export default function Testimonials() {
  return (
    <section className="py-24 bg-white">

      <div className="mx-auto max-w-7xl px-8">

        <div className="text-center">

          <span className="rounded-full bg-blue-100 px-5 py-2 font-semibold text-blue-600">
            Student Reviews
          </span>

          <h2 className="mt-6 text-5xl font-extrabold text-gray-900">
            What Students Say
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Hundreds of students have transformed their learning journey with EduAdda.
          </p>

        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {testimonials.map((student) => (
            <TestimonialCard
              key={student.name}
              {...student}
            />
          ))}

        </div>

      </div>

    </section>
  );
}