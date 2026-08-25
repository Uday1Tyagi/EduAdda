"use client";

import { motion } from "framer-motion";

export default function FeatureCard({ icon, title, description }) {
  return (
    <motion.div
      whileHover={{
        y: -10,
        scale: 1.02,
      }}
      transition={{ duration: 0.3 }}
      className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-2xl"
    >
      {/* Icon */}

      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-100 text-4xl text-blue-600 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
        {icon}
      </div>

      {/* Title */}

      <h3 className="text-2xl font-bold text-gray-900">
        {title}
      </h3>

      {/* Description */}

      <p className="mt-4 leading-7 text-gray-600">
        {description}
      </p>
    </motion.div>
  );
}