import Image from "next/image";
import Link from "next/link";

export default function ProjectsPage() {
  const projects = [
    {
      title: "Ayesha School",
      desc: "bright future to our children",
      img: "/bright.jpg", 
      link: "https://nager.vercel.app/",
    },
    {
      title: "E-Commerce Website",
      desc: "Modern e-commerce platform with cart & checkout",
      img: "/e-come.jpg",
      link: "https://tayyasar.vercel.app/",
    },
    {
      title: "Portfolio Website",
      desc: "Responsive personal portfolio built with Next.js 15",
      img: "/pot.jpg",
      link: "https://kite-rose.vercel.app/",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto py-16 px-6">
      <h1 className="text-4xl font-bold text-center mb-12">My Projects</h1>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((project, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"
          >
            {/* Project Image */}
            <Image
              src={project.img}
              alt={project.title}
              width={400}
              height={250}
              className="w-full h-56 object-cover"
            />

            {/* Project Info */}
            <div className="p-5 text-center">
              <h2 className="text-xl font-semibold">{project.title}</h2>
              <p className="text-gray-600 mt-2">{project.desc}</p>

              {/* Link Button */}
              <Link
                href={project.link}
                target="_blank"
                className="inline-block mt-4 px-5 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
              >
                View Project
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}