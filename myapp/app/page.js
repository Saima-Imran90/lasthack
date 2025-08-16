// app/page.jsx
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center text-center mt-20 px-4">
      <h1 className="text-5xl font-bold mb-4 text-gray-800">
        Build Your Portfolio Online
      </h1>
      <p className="text-gray-600 mb-8 max-w-xl">
        Login or signup to create your professional portfolio easily and showcase your skills.
      </p>
      <div className="space-x-4">
        <Link
          href="/signup"
          className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
        >
          Get Started
        </Link>
        <Link
          href="/login"
          className="bg-gray-200 text-gray-800 px-6 py-3 rounded hover:bg-gray-300"
        >
          Login
        </Link>
      </div>
    </div>
  );
}
