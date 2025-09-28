import { FaFacebook, FaGithub, FaTiktok, FaWhatsapp } from "react-icons/fa";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col items-center">
        {/* Social Links */}
        <div className="flex space-x-6 text-2xl mb-6">
          <Link
            href="https://wa.me/923170145512" // 📌 apna WhatsApp link
            target="_blank"
            className="hover:text-green-400 transition"
          >
            <FaWhatsapp />
          </Link>
          <Link
            href="https://www.facebook.com/share/17bgt5ww8N/"
            target="_blank"
            className="hover:text-blue-500 transition"
          >
            <FaFacebook />
          </Link>
          <Link
            href="https://github.com/zahranosheen"
            target="_blank"
            className="hover:text-gray-400 transition"
          >
            <FaGithub />
          </Link>
          <Link
            href="https://www.tiktok.com/@zahranosheen?_t=ZS-90551rANJeD&_r=1"
            target="_blank"
            className="hover:text-pink-400 transition"
          >
            <FaTiktok />
          </Link>
        </div>

        {/* Divider */}
        <div className="w-full border-t border-gray-700"></div>

        {/* Copyright */}
        <p className="text-sm text-gray-500 mt-4 text-center">
          © {new Date().getFullYear()} Zahra Nosheen. All rights reserved.
        </p>
      </div>
    </footer>
  );
}