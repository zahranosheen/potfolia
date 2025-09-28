import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="flex justify-between items-center px-8 py-4 bg-blue-300">
      {/* Left Side Profile Picture */}
      <div className="flex items-center space-x-3">
        
        <span className="text-xl font-bold text-gray-900">Zahra Nosheen</span>
      </div>

      {/* Right Side Navigation */}
      <nav>
        <ul className="flex space-x-6 text-lg font-medium text-gray-700">
          <li>
            <Link href="/" className="hover:text-blue-600 transition">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-blue-600 transition">
              About
            </Link>
          </li>
          <li>
            <Link href="/projects" className="hover:text-blue-600 transition">
              Projects
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-blue-600 transition">
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}