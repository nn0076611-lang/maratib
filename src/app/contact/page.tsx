export default function Contact() {
  return (
    <div className="max-w-xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-center mb-6">
        Book Your Trip
      </h2>

      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border rounded-lg"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 border rounded-lg"
        />

        <input
          type="date"
          className="w-full p-3 border rounded-lg"
        />

        <textarea
          placeholder="Destination / Details"
          rows={4}
          className="w-full p-3 border rounded-lg"
        />

        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800"
        >
          Book Now
        </button>
      </form>
    </div>
  );
}