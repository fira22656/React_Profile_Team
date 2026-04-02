import { Link } from "react-router-dom";
import foto3 from "../assets/foto3.jpeg";

function Profil3() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-40"></div>

        <div className="px-8 pb-10">
          <div className="-mt-16 flex flex-col items-center text-center">
            <img
              src={foto3}
              alt="Foto Profil"
              className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
            />

            <h1 className="mt-4 text-3xl font-bold text-gray-800">
              Khoirun Nisa
            </h1>
            <p className="text-blue-600 font-medium">
              Mahasiswa D3 Teknologi Informasi
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-10">
            <div className="bg-gray-50 rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Biodata</h2>
              <div className="space-y-3 text-gray-700">
                <p><span className="font-semibold">Kelas:</span> T2H</p>
                <p><span className="font-semibold">Jurusan/Prodi:</span> D3 Teknologi Informasi</p>
                <p><span className="font-semibold">Domisili:</span> Kota Banyuwangi</p>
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
              Saya merupakan pribadi yang terbiasa berpikir terlebih dahulu sebelum
              mengerjakan sesuatu, karena saya percaya bahwa perencanaan yang baik
              akan menghasilkan pekerjaan yang lebih terarah dan maksimal. Dengan
              kebiasaan tersebut, saya dapat menganalisis suatu permasalahan secara
              lebih mendalam sebelum menentukan langkah yang akan diambil. Dalam
              proses belajar di bidang teknologi informasi, khususnya pemrograman
              web, saya berusaha memahami setiap konsep secara bertahap, mulai dari
              struktur dasar HTML, penggunaan CSS dan Tailwind untuk desain tampilan,
              hingga pemanfaatan ReactJS dalam membangun aplikasi web yang lebih
              interaktif. Saya menyadari bahwa pengembangan web tidak hanya tentang
              menulis kode, tetapi juga tentang bagaimana merancang struktur,
              memahami kebutuhan pengguna, serta memastikan tampilan dan fungsi
              berjalan dengan baik. Pada project pemrograman web yang saya kerjakan
              dengan kelompok saya, saya menerapkan kebiasaan berpikir sistematis
              dengan merencanakan desain halaman profil, menentukan komponen yang
              diperlukan, serta memahami alur kerja penggunaan GitHub dalam
              kolaborasi tim. Saya berusaha mengerjakan setiap bagian dengan teliti
              dan terstruktur agar hasil project sesuai dengan instruksi dan dapat
              berjalan dengan baik. Selain itu, saya juga belajar untuk bekerja sama
              dalam tim, berbagi tugas, serta bertanggung jawab terhadap bagian yang
              saya kerjakan. Melalui project ini, saya berharap dapat meningkatkan
              kemampuan dalam pemrograman web, memahami alur pengembangan aplikasi,
              serta melatih pola pikir logis dan sistematis dalam menyelesaikan
              masalah. Saya memiliki semangat untuk terus belajar dan berkembang
              agar dapat menjadi individu yang kompeten di bidang teknologi
              informasi dan mampu berkontribusi dalam pengembangan aplikasi web di
              masa depan.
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
                <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full">Teamwork</span>
                <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full">Problem Solving</span>
                <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full">Communication</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm mt-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Social Media</h2>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.instagram.com/novia.nisaa?igsh=YWNsb2FmNnAxNW8y&utm_source=qr"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 bg-pink-500 text-white px-4 py-2 rounded-lg hover:opacity-90"
              >
                <span>📷</span>
                <span>Instagram</span>
              </a>

              <a
                href="mailto:noviakhoirunnisa05@gmail.com"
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
              className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl shadow-md hover:scale-105 transition"
            >
              Kembali ke Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profil3;