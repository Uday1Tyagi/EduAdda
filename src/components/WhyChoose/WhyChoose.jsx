"use client";

import { motion } from "framer-motion";
import FeatureCard from "./FeatureCard";

import {
  FaChalkboardTeacher,
  FaLaptop,
  FaBookOpen,
  FaClock,
  FaWhatsapp,
  FaWallet,
} from "react-icons/fa";

export default function WhyChoose() {
  const features = [
    {
      icon: <FaChalkboardTeacher />,
      title: "Expert Teachers",
      description:
        "Learn from experienced teachers who focus on practical understanding, concept clarity and personalized guidance.",
    },
    {
      icon: <FaLaptop />,
      title: "Live Interactive Classes",
      description:
        "Attend engaging live online classes with real-time doubt solving and interactive discussions.",
    },
    {
      icon: <FaBookOpen />,
      title: "Study Material",
      description:
        "Receive well-structured notes, assignments, practice questions and revision material after every class.",
    },
    {
      icon: <FaClock />,
      title: "Flexible Timings",
      description:
        "Choose weekday or weekend batches that fit your schedule and learning pace.",
    },
    {
      icon: <FaWhatsapp />,
      title: "WhatsApp Support",
      description:
        "Stay connected through WhatsApp for updates, reminders and quick doubt support.",
    },
    {
      icon: <FaWallet />,
      title: "Affordable Fees",
      description:
        "High-quality education at student-friendly prices with a FREE demo before enrollment.",
    },
  ];

  return (
    <section
      id="about"
      className="bg-gray-50 py-24"
    >
      <div className="mx-auto max-w-7xl px-8">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="rounded-full bg-blue-100 px-5 py-2 font-semibold text-blue-600">
            Why Choose EduAdda
          </span>

          <h2 className="mt-6 text-5xl font-extrabold text-gray-900">
            Learn Better,
            <span className="text-blue-600"> Grow Faster</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            We provide quality online education through experienced teachers,
            interactive live classes and continuous academic support to help
            every student succeed.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>

      </div>
    </section>
  );
}