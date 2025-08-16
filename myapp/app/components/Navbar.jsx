"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-black shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-blue-400">Portfolio Builder</Link>
        <div className="space-x-4">
          <Link href="/login" className="text-white hover:text-blue-600">Login</Link>
          <Link href="/signup" className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700">Signup</Link>
        </div>
      </div>
    </nav>
  );
}
