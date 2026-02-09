import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function Contact() {
  return (
    <div>
      <Navbar />
      <section className="p-10 max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold mb-6">Contact Us</h2>
        <form className="flex flex-col gap-4">
          <input type="text" placeholder="Name" className="border p-3 rounded" />
          <input type="email" placeholder="Email" className="border p-3 rounded" />
          <textarea placeholder="Message" className="border p-3 rounded"></textarea>
          <button type="submit" className="bg-blue-900 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition">
            Send Message
          </button>
        </form>
      </section>
      <Footer />
    </div>
  );
}
