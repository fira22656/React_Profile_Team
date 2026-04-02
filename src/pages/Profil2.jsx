import { Link } from "react-router-dom";
import foto2 from "../assets/foto2.jpeg";

function Profil2() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-white to-blue-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-pink-500 to-blue-500 h-40"></div>

        <div className="px-8 pb-10">
          <div className="-mt-16 flex flex-col items-center text-center">
            <img
              src={foto2}
              alt="Foto Profil"
              className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
            />

            <h1 className="mt-4 text-3xl font-bold text-gray-800">
              Fira Salimah
            </h1>
            <p className="text-pink-600 font-medium">
              Mahasiswa D3 Teknologi Informasi
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-10">
            <div className="bg-gray-50 rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Biodata</h2>
              <div className="space-y-3 text-gray-700">
                <p><span className="font-semibold">Kelas:</span> T2H</p>
                <p><span className="font-semibold">Jurusan/Prodi:</span> D3 Teknologi Informasi</p>
                <p><span className="font-semibold">Domisili:</span> Kota Gresik</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Software</h2>
              <div className="space-y-3 text-gray-700">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📄</span>
                  <span>Microsoft Office</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🎨</span>
                  <span>Canva</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">💻</span>
                  <span>Visual Studio Code</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm mt-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Tentang Diri</h2>
            <p className="text-gray-700 leading-relaxed">
              Saya berasal dari Kota Gresik. Saat ini saya sedang belajar banyak hal
              tentang dunia teknologi, terutama tentang pemrograman, pembuatan aplikasi,
              dan kerja sama dalam tim. Sebagai mahasiswa, saya berusaha untuk terus
              belajar dan mengembangkan kemampuan saya di bidang teknologi informasi.
              Saya juga senang mencoba hal-hal baru dan menambah pengalaman, baik dari
              tugas kuliah maupun dari kerja kelompok bersama teman-teman. Selain itu,
              saya ingin meningkatkan keterampilan saya agar bisa menjadi lebih percaya
              diri dan siap menghadapi dunia kerja di masa depan. Harapan saya selama
              kuliah di Teknologi Informasi adalah bisa mendapatkan ilmu yang bermanfaat,
              menambah pengalaman, dan menjadi pribadi yang lebih mandiri serta mampu
              menggunakan teknologi dengan baik.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-gray-50 rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Hard Skill</h2>
              <div className="flex flex-wrap gap-3">
                <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full">HTML</span>
                <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full">JavaScript</span>
                <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full">React JS</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Soft Skill</h2>
              <div className="flex flex-wrap gap-3">
                <span className="bg-pink-100 text-pink-700 px-4 py-2 rounded-full">Teamwork</span>
                <span className="bg-pink-100 text-pink-700 px-4 py-2 rounded-full">Problem Solving</span>
                <span className="bg-pink-100 text-pink-700 px-4 py-2 rounded-full">Communication</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm mt-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Social Media</h2>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.instagram.com/fiirasal?igsh=NjQ3Y2Z5cmU3dG9h&utm_source=qr"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 bg-pink-500 text-white px-4 py-2 rounded-lg hover:opacity-90"
              >
                <span>📷</span>
                <span>Instagram</span>
              </a>

              <a
                href="mailto:fira2256@gmail.com"
                className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:opacity-90"
              >
                <span>✉️</span>
                <span>Email</span>
              </a>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/"
              className="inline-block bg-gradient-to-r from-pink-500 to-blue-500 text-white px-6 py-3 rounded-xl shadow-md hover:scale-105 transition"
            >
              Kembali ke Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profil2;