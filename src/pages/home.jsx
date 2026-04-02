 import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-blue-50 p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-blue-700 mb-4">
          Project Profil Kelompok
        </h1>
        <p className="text-center text-gray-600 mb-10">
          Pilih profil anggota kelompok di bawah ini.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          <Link
            to="/profil-1"
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
          >
            <h2 className="text-2xl font-semibold text-blue-600 mb-2">
              Profil Anggota 1
            </h2>
            <p className="text-gray-500">Klik untuk melihat profil anggota 1.</p>
          </Link>

          <Link
            to="/profil-2"
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
          >
            <h2 className="text-2xl font-semibold text-blue-600 mb-2">
              Profil Anggota 2
            </h2>
            <p className="text-gray-500">Klik untuk melihat profil anggota 2.</p>
          </Link>

          <Link
            to="/profil-3"
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
          >
            <h2 className="text-2xl font-semibold text-blue-600 mb-2">
              Profil Anggota 3
            </h2>
            <p className="text-gray-500">Klik untuk melihat profil anggota 3.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;