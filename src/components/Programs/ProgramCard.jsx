"use client";

import { motion } from "framer-motion";
import {
  FaLaptopCode,
  FaLanguage,
  FaCalculator,
  FaGraduationCap,
  FaArrowRight,
} from "react-icons/fa";

export default function ProgramCard({ program }) {
  const icons = {
    language: <FaLanguage />,
    code: <FaLaptopCode />,
    calculator: <FaCalculator />,
    graduation: <FaGraduationCap />,
  };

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
        {icons[program.icon]}
      </div>

      {/* Title */}

      <h3 className="mb-4 text-2xl font-bold text-gray-900">
        {program.title}
      </h3>

      {/* Description */}

      <p className="leading-7 text-gray-600">
        {program.description}
      </p>

      {/* Button */}

      <button
        className="mt-8 flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-blue-700 hover:shadow-lg"
      >
        Learn More
        <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
      </button>
    </motion.div>
  );
}