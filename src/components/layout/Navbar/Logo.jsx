import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="text-3xl font-extrabold tracking-tight text-blue-600 transition duration-300 hover:text-blue-700"
    >
      EduAdda
    </Link>
  );
}