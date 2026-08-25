import Link from "next/link";
import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-slate-900 pt-24 pb-8 text-white">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Logo */}

          <div>

            <Link
              href="/"
              className="text-4xl font-bold text-blue-400 transition hover:text-blue-300"
            >
              EduAdda
            </Link>

            <p className="mt-6 leading-8 text-gray-400">
              EduAdda is a modern online learning platform helping students
              excel in English Speaking, Programming, Mathematics and School
              Tuition through interactive live classes and expert guidance.
            </p>

            {/* Social Icons */}

            <div className="mt-8 flex gap-4">

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 transition duration-300 hover:bg-pink-600"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 transition duration-300 hover:bg-blue-600"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 transition duration-300 hover:bg-red-600"
              >
                <FaYoutube />
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 transition duration-300 hover:bg-sky-600"
              >
                <FaLinkedinIn />
              </a>

            </div>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="mb-6 text-xl font-semibold">
              Quick Links
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li>
                <Link href="/" className="transition hover:text-blue-400">
                  Home
                </Link>
              </li>

              <li>
                <Link href="#programs" className="transition hover:text-blue-400">
                  Programs
                </Link>
              </li>

              <li>
                <Link href="#about" className="transition hover:text-blue-400">
                  About
                </Link>
              </li>

              <li>
                <Link href="#reviews" className="transition hover:text-blue-400">
                  Reviews
                </Link>
              </li>

              <li>
                <Link href="#contact" className="transition hover:text-blue-400">
                  Contact
                </Link>
              </li>

            </ul>

          </div>

          {/* Courses */}

          <div>

            <h3 className="mb-6 text-xl font-semibold">
              Courses
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li className="cursor-pointer transition hover:text-blue-400">
                English Speaking
              </li>

              <li className="cursor-pointer transition hover:text-blue-400">
                Programming
              </li>

              <li className="cursor-pointer transition hover:text-blue-400">
                Mathematics
              </li>

              <li className="cursor-pointer transition hover:text-blue-400">
                School Tuition
              </li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="mb-6 text-xl font-semibold">
              Contact
            </h3>

            <div className="space-y-5 text-gray-400">

              <a
                href="tel:+918920319140"
                className="block transition hover:text-blue-400"
              >
                📞 +91 89203 19140
              </a>

              <a
                href="mailto:eduaddaacademy@gmail.com"
                className="block transition hover:text-blue-400"
              >
                📧 eduaddaacademy@gmail.com
              </a>

              <a
                href="https://wa.me/918920319140"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition hover:text-green-400"
              >
                <FaWhatsapp />
                WhatsApp Support
              </a>

              <p>
                📍 Ghaziabad, Uttar Pradesh
              </p>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-slate-700 pt-8 md:flex-row">

          <p className="text-center text-gray-500 md:text-left">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-blue-400">
              EduAdda
            </span>. All Rights Reserved.
          </p>

          <p className="text-sm text-gray-500">
            Learn Today. Lead Tomorrow. 🚀
          </p>

        </div>

      </div>
    </footer>
  );
}