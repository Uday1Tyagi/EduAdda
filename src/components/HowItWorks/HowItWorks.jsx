"use client";

import StepCard from "./StepCard";
import { steps } from "./stepsData";

export default function HowItWorks() {
  return (
    <section className="bg-blue-50 py-24">

      <div className="mx-auto max-w-7xl px-8">

        <div className="text-center">

          <span className="rounded-full bg-blue-100 px-5 py-2 font-semibold text-blue-600">
            Simple Process
          </span>

          <h2 className="mt-6 text-5xl font-extrabold text-gray-900">
            How It Works
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Join EduAdda in just four simple steps and begin your learning journey.
          </p>

        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {steps.map((step, index) => (
            <StepCard
              key={step.title}
              number={index + 1}
              {...step}
            />
          ))}

        </div>

      </div>

    </section>
  );
}