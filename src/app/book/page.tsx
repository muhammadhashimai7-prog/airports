import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function Book() {
  return (
    <div>
      <Navbar />
      <section className="p-10 max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold mb-6">Book Your Flight</h2>
        <form className="flex flex-col gap-4">
          <input type="text" placeholder="Full Name" className="border p-3 rounded" />
          <input type="email" placeholder="Email" className="border p-3 rounded" />
          <select className="border p-3 rounded">
            <option>Select Airport</option>
            <option>Heathrow Airport</option>
            <option>Dubai International</option>
            <option>JFK Airport</option>
          </select>
          <button type="submit" className="bg-yellow-500 text-black px-6 py-3 rounded-lg hover:bg-yellow-400 transition">
            Book Now
          </button>
        </form>
      </section>
      <Footer />
    </div>
  );
}
