import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-center min-h-screen px-8 py-16 gap-12">
      {/* Left Side Big Picture */}
      <div className="w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-gray-300 shadow-lg">
        <Image
          src="/hero.jpg" // 📌 apna image
          alt="Zahra Nosheen"
          width={400}
          height={400}
          className="object-cover"
          priority
        />
      </div>

      {/* Right Side Description */}
      <div className="text-center md:text-left max-w-lg">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
          Hi, I am <span className="text-blue-600">Zahra Nosheen</span>
        </h2>
        <p className="mt-4 text-lg md:text-xl text-gray-600">
          I’m an AI Developer and Automation Expert passionate about building
          intelligent solutions and modern web applications.
        </p>

        {/* CTA Buttons */}
        <div className="mt-6 flex gap-4 justify-center md:justify-start">
          <Link
            href="/projects"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
          >
            View Projects
          </Link>
          <Link
            href="/contact"
            className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg shadow hover:bg-gray-300 transition"
          >
            Contact Me
          </Link>
        </div>
      </div>
    </section>
  );
}