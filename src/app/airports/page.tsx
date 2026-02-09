import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import AirportCard from "@/components/AirportsCard";

const airports = [
  { id: 1, name: "Heathrow Airport", location: "London, UK", code: "LHR", image: "bhowana.jpg" },
  { id: 2, name: "Dubai International", location: "Dubai, UAE", code: "DXB", image: "chiniot.jpg" },
  { id: 3, name: "JFK Airport", location: "New York, USA", code: "JFK", image: "lahore.jpg" },
];

export default function Airports() {
  return (
    <div>
      <Navbar />
      <section className="p-10 max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
        {airports.map((airport) => (
          <AirportCard key={airport.id} airport={airport} />
        ))}
      </section>
      <Footer />
    </div>
  );
}
