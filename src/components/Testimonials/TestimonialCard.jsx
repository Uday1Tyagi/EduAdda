"use client";

import { motion } from "framer-motion";
import Rating from "./Rating";

export default function TestimonialCard({
  name,
  course,
  review,
  rating,
}) {
  return (
    <motion.div
      whileHover={{
        y: -10,
      }}
      className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm"
    >
      <Rating rating={rating} />

      <p className="leading-8 text-gray-600">
        "{review}"
      </p>

      <div className="mt-8">

        <h3 className="text-xl font-bold text-gray-900">
          {name}
        </h3>

        <p className="text-blue-600">
          {course}
        </p>

      </div>
    </motion.div>
  );
}