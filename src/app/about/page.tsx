import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function About() {
  return (
    <div>
      <Navbar />
      <section className="p-10 max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold mb-6">About AirPro</h2>
        <p className="text-gray-700 text-lg leading-relaxed">
          AirPro is your ultimate platform to view, explore, and book airports across the world. 
          We provide premium services with a professional and high-class experience.
        </p>
      </section>
      <Footer />
    </div>
  );
}
