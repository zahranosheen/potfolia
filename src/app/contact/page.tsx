export default function ContactPage() {
  return (
    <section className="max-w-4xl mx-auto py-16 px-6 text-center">
      <h1 className="text-4xl font-bold mb-6">Contact Me</h1>
      <p className="text-lg text-gray-600 mb-8">
        Let’s connect! Fill out the form below or reach me via social media.
      </p>
      <form className="flex flex-col gap-4 max-w-xl mx-auto">
        <input
          type="text"
          placeholder="Your Name"
          className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          placeholder="Your Message"
          className="border p-3 rounded-lg h-32 focus:ring-2 focus:ring-blue-500"
        />
        <button className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
          Send Message
        </button>
      </form>
    </section>
  );
}