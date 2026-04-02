import { Link } from "react-router-dom";
import bg from "../assets/team.jpeg";

function Home() {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center relative"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="absolute top-0 left-0 w-full flex justify-between items-center px-8 py-4 text-white z-10">
        <h1 className="font-bold text-lg">Kelompok Cikampek</h1>

        <div className="flex gap-3">
          <Link to="/" className="bg-black/50 px-3 py-1 rounded hover:bg-black">
            Home
          </Link>
          <Link to="/profil-1" className="bg-black/50 px-3 py-1 rounded hover:bg-black">
            Lukito
          </Link>
          <Link to="/profil-2" className="bg-black/50 px-3 py-1 rounded hover:bg-black">
            Fira
          </Link>
          <Link to="/profil-3" className="bg-black/50 px-3 py-1 rounded hover:bg-black">
            Nisa
          </Link>
        </div>
      </div>

      <div className="relative backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-10 max-w-2xl text-center text-white shadow-2xl z-10">
        <p className="text-sm mb-2 uppercase tracking-widest">
          Project Implementasi React
        </p>

        <h1 className="text-4xl font-bold mb-4">
          PROFILE KELOMPOK CIKAMPEK
        </h1>

        <p className="text-sm leading-relaxed text-gray-200">
          Website ini merupakan hasil dari project implementasi ReactJS yang dirancang
          untuk menampilkan profil kelompok secara modern dan interaktif. Dalam
          pengembangannya, kami menggunakan React dan Tailwind CSS untuk menciptakan
          tampilan yang responsif, menarik, dan mudah digunakan.
        </p>

        <div className="flex justify-between mt-6 text-xs text-gray-300">
          <span>Pemrograman Web</span>
          <span>T2H</span>
          <span>Teknologi Informasi</span>
        </div>
      </div>
    </div>
  );
}

export default Home;