"use client";

import Link from "next/link";
import HeroStats from "./HeroStats";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="bg-gradient-to-br from-slate-50 via-white to-blue-50"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-16 px-8 py-24 lg:flex-row">

        {/* Left */}

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-xl"
        >

          <span className="inline-flex items-center rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-600">
            🎓 Live Online Classes
          </span>

          <h1 className="mt-8 text-5xl font-extrabold leading-tight text-gray-900 lg:text-6xl">
            Learn Smarter.
            <br />
            Build Your Future
            <span className="text-blue-600">
              {" "}
              With EduAdda.
            </span>
          </h1>

          <p className="mt-8 text-lg leading-9 text-gray-600">
            Join live online classes designed to improve your English,
            Programming, Mathematics, and School academics with experienced
            teachers, interactive learning, and personalized guidance.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">

            <Link
              href="#contact"
              className="rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-2xl"
            >
              Book FREE Demo
            </Link>

            <Link
              href="#programs"
              className="rounded-xl border border-gray-300 bg-white px-8 py-4 font-semibold text-gray-700 transition-all duration-300 hover:-translate-y-1 hover:border-blue-600 hover:text-blue-600"
            >
              Explore Programs
            </Link>

          </div>

          <HeroStats />

        </motion.div>

        {/* Right */}

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex w-full justify-center lg:justify-end lg:-mt-8"
        >

          <img
            src="/images/hero.svg"
            alt="EduAdda Online Learning"
            className="h-auto w-full max-w-md lg:max-w-xl"
          />

        </motion.div>

      </div>
    </section>
  );
}