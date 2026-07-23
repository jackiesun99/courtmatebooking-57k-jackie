export default function Home() {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center px-6">
      <h1 className="text-5xl font-bold text-gray-900 mb-4">🎾 CourtMate</h1>

      <p className="text-xl text-gray-600 text-center max-w-xl mb-10">
        Find and book tennis courts near you.
      </p>

      <button className="bg-blue-600 text-white px-8 py-4 rounded-xl text-lg hover:bg-blue-700 transition">
        Find Courts
      </button>
    </main>
  );
}
