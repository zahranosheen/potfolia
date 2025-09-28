"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const Navbar = () => {
  const pathname = usePathname();

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white shadow">
      <div className="max-w-7xl mx-auto flex justify-center gap-10 py-4">
        {links.map((link) => (
          <Link
            key={link.path}
            href={link.path}
            className={`text-lg font-medium hover:text-blue-600 transition ${
              pathname === link.path ? "text-blue-600" : "text-gray-700"
            }`}
          >
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  );
};