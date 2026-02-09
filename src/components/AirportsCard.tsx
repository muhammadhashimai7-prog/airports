type Airport = {
  id: number;
  name: string;
  location: string;
  code: string;
  image: string;
};

export default function AirportCard({ airport }: { airport: Airport }) {
  return (
    <div className="border rounded-lg shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300">
      <img src={airport.image} alt={airport.name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="font-bold text-xl">{airport.name}</h3>
        <p className="text-gray-600">{airport.location}</p>
        <p className="text-gray-800 font-semibold">Code: {airport.code}</p>
      </div>
    </div>
  );
}
