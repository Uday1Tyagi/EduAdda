"use client";

import ContactForm from "./ContactForm";
import {
  FaGift,
  FaChalkboardTeacher,
  FaLaptop,
  FaBookOpen,
  FaWhatsapp,
} from "react-icons/fa";

const features = [
  {
    icon: <FaGift />,
    title: "FREE 3-Day Demo",
    description:
      "Experience our live classes before making any payment. No registration fee required.",
  },
  {
    icon: <FaChalkboardTeacher />,
    title: "Expert Teachers",
    description:
      "Learn from experienced educators with concept-based teaching and personal guidance.",
  },
  {
    icon: <FaLaptop />,
    title: "Live Interactive Classes",
    description:
      "Attend engaging live online classes with real-time doubt solving and discussions.",
  },
  {
    icon: <FaBookOpen />,
    title: "Complete Study Material",
    description:
      "Receive PDF notes, assignments and practice material for every topic.",
  },
  {
    icon: <FaWhatsapp />,
    title: "WhatsApp Support",
    description:
      "Stay connected through WhatsApp for class reminders, updates and doubt support.",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-gradient-to-b from-blue-50 via-blue-100 to-blue-50 py-36"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mb-20 text-center">

          <span className="inline-block rounded-full bg-blue-100 px-6 py-2 font-semibold text-blue-600">
            Book FREE Demo
          </span>

          <h2 className="mt-6 text-5xl font-bold text-gray-900">
            Book Your FREE Demo Class
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-xl leading-9 text-gray-600">
            Experience our teaching style with a FREE 3-day live demo.
            No registration fee. No commitment. Just quality learning.
          </p>

        </div>

        {/* Content */}

        <div className="grid items-start gap-20 lg:grid-cols-2">

          {/* Left */}

          <div>

            <h3 className="mb-8 text-4xl font-bold text-gray-900">
              Why Choose EduAdda?
            </h3>

            <div className="space-y-6 rounded-3xl bg-white p-10 shadow-2xl">

              {features.map((feature) => (

                <div
                  key={feature.title}
                  className="group flex items-start gap-5 rounded-2xl p-3 transition-all duration-300 hover:bg-blue-50"
                >

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-2xl text-blue-600 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">

                    {feature.icon}

                  </div>

                  <div>

                    <h4 className="text-xl font-bold text-gray-900">
                      {feature.title}
                    </h4>

                    <p className="mt-2 leading-7 text-gray-600">
                      {feature.description}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          </div>

          {/* Right */}

          <ContactForm />

        </div>

      </div>
    </section>
  );
}