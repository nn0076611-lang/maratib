import Image from "next/image";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <div className="relative h-[80vh]">
        <Image
          src="/hero.jpg"
          alt="Travel"
          fill
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white text-center">
          <h1 className="text-5xl font-bold mb-4">
            Explore the World 🌍
          </h1>
          <p className="text-lg">
            Discover amazing places with TravelMint
          </p>
        </div>
      </div>

      {/* Destinations */}
      <div className="max-w-6xl mx-auto p-6">
        <h2 className="text-3xl font-bold text-center mb-8">
          Popular Destinations
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          <Image
            src="/place1.jpg"
            alt="Place"
            width={400}
            height={300}
            className="rounded-lg shadow hover:scale-105 transition"
          />
          <Image
            src="/place2.jpg"
            alt="Place"
            width={400}
            height={300}
            className="rounded-lg shadow hover:scale-105 transition"
          />
          <Image
            src="/place3.jpg"
            alt="Place"
            width={400}
            height={300}
            className="rounded-lg shadow hover:scale-105 transition"
          />
        </div>
      </div>
    </div>
  );
}