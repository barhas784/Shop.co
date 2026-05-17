import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-8xl font-black font-display text-gray-100">404</h1>
      <h2 className="text-2xl font-black font-display -mt-4 mb-4">PAGE NOT FOUND</h2>
      <p className="text-gray-500 mb-8">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link href="/" className="inline-block bg-black text-white px-10 py-4 rounded-full font-semibold hover:bg-gray-800 transition-colors">
        Back to Home
      </Link>
    </div>
  );
}
