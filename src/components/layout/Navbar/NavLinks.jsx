"use client";

import { useEffect, useState } from "react";

const links = [
  { name: "Home", href: "#home" },
  { name: "Programs", href: "#programs" },
  { name: "About", href: "#about" },
  { name: "Reviews", href: "#reviews" },
  { name: "Contact", href: "#contact" },
];

export default function NavLinks() {
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      {
        threshold: 0.5,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <ul className="hidden md:flex gap-10 font-medium">

      {links.map((link) => (
        <li key={link.name}>

          <a
            href={link.href}
            className={`transition-all duration-300 hover:text-blue-600 hover:font-semibold ${
              active === link.href
                ? "text-blue-600 font-semibold"
                : "text-gray-600"
            }`}
          >
            {link.name}
          </a>

        </li>
      ))}

    </ul>
  );
}