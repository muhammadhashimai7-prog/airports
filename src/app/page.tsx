import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <Navbar />
      <header className="h-screen bg-[url('/airport-bg.jpg')] bg-cover bg-center flex flex-col justify-center items-center text-white">
        <h1 className="text-5xl font-bold mb-4">Welcome to AirPro</h1>
        <p className="text-xl mb-6">Your premium airport booking platform</p>
        <Link href="/airports" className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-bold hover:bg-yellow-400 transition">
          Explore Airports
        </Link>
      </header>
      <Footer />
    </div>
  );
}
