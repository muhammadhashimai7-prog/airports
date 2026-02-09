"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-900 text-white p-4 flex justify-between items-center shadow-md">
      <div className="text-2xl font-bold">AirPro</div>
      <div className="space-x-6">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/airports">View Airports</Link>
        <Link href="/book">Book Now</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
}
