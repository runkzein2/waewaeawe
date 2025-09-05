
import React, { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Privacy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'LelangMobil.com - Kebijakan Privasi';
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-auction-blue to-auction-light-blue py-12">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Kebijakan Privasi
            </h1>
            <p className="text-white/90 max-w-3xl mx-auto">
              Berlaku efektif sejak 1 Januari 2025
            </p>
          </div>
        </section>

        {/* Privacy Content */}
        <section className="container mx-auto px-4 py-12">
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 md:p-8">
            <div className="prose prose-lg max-w-none">
              <p>
                LelangMobil.com ("kami", "platform") berkomitmen untuk melindungi privasi Anda. Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, mengungkapkan, dan melindungi informasi pribadi Anda saat Anda menggunakan situs web dan layanan kami.
              </p>
              
              <p>
                Dengan menggunakan layanan kami, Anda menyetujui praktik yang dijelaskan dalam Kebijakan Privasi ini. Jika Anda tidak setuju dengan kebijakan ini, mohon untuk tidak menggunakan layanan kami.
              </p>
              
              <h2 className="text-xl font-semibold text-auction-blue mt-8">1. Informasi yang Kami Kumpulkan</h2>
              <p>Kami dapat mengumpulkan jenis informasi berikut:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Informasi Identitas:</strong> Nama, alamat email, nomor telepon, alamat, tanggal lahir, nomor KTP, dan dokumen identitas lainnya.
                </li>
                <li>
                  <strong>Informasi Finansial:</strong> Informasi rekening bank, riwayat pembayaran, dan transaksi.
                </li>
                <li>
                  <strong>Informasi Kendaraan:</strong> Detail kendaraan yang Anda tawarkan untuk dijual atau yang Anda tawar.
                </li>
                <li>
                  <strong>Informasi Penggunaan:</strong> Bagaimana Anda berinteraksi dengan situs kami, termasuk halaman yang dikunjungi, waktu kunjungan, dan fitur yang digunakan.
                </li>
                <li>
                  <strong>Informasi Perangkat:</strong> Alamat IP, jenis perangkat, sistem operasi, browser, dan data teknis lainnya.
                </li>
              </ul>
              
              <h2 className="text-xl font-semibold text-auction-blue mt-8">2. Bagaimana Kami Menggunakan Informasi Anda</h2>
              <p>Kami menggunakan informasi yang kami kumpulkan untuk:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Menyediakan, mempertahankan, dan meningkatkan layanan kami.</li>
                <li>Memproses transaksi dan mengirim pemberitahuan terkait transaksi.</li>
                <li>Memverifikasi identitas Anda dan mencegah penipuan.</li>
                <li>Mengirimkan pembaruan, pemberitahuan, dan materi pemasaran.</li>
                <li>Mematuhi kewajiban hukum dan menyelesaikan sengketa.</li>
                <li>Menganalisis tren penggunaan dan meningkatkan pengalaman pengguna.</li>
              </ul>
              
              <h2 className="text-xl font-semibold text-auction-blue mt-8">3. Berbagi Informasi Anda</h2>
              <p>Kami dapat membagikan informasi pribadi Anda dengan:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Pengguna Lain:</strong> Informasi tertentu mungkin dibagikan antara penjual dan pembeli untuk memfasilitasi transaksi.
                </li>
                <li>
                  <strong>Penyedia Layanan:</strong> Perusahaan yang membantu kami menjalankan bisnis dan layanan (pemrosesan pembayaran, hosting, analitik).
                </li>
                <li>
                  <strong>Mitra Bisnis:</strong> Termasuk dealer mobil, lembaga pembiayaan, dan perusahaan asuransi.
                </li>
                <li>
                  <strong>Otoritas Hukum:</strong> Jika diwajibkan oleh hukum, perintah pengadilan, atau proses hukum.
                </li>
                <li>
                  <strong>Penerus Bisnis:</strong> Jika terjadi merger, akuisisi, atau penjualan aset.
                </li>
              </ul>
              
              <h2 className="text-xl font-semibold text-auction-blue mt-8">4. Keamanan Data</h2>
              <p>
                Kami menerapkan langkah-langkah keamanan teknis, administratif, dan fisik yang dirancang untuk melindungi informasi pribadi Anda dari akses, pengungkapan, penggunaan, dan modifikasi yang tidak sah. Namun, tidak ada metode transmisi atau penyimpanan elektronik yang 100% aman. Meskipun kami berusaha untuk melindungi informasi Anda, kami tidak dapat menjamin keamanan mutlak.
              </p>
              
              <h2 className="text-xl font-semibold text-auction-blue mt-8">5. Penyimpanan Data</h2>
              <p>
                Kami akan menyimpan informasi pribadi Anda selama diperlukan untuk memenuhi tujuan yang tercantum dalam Kebijakan Privasi ini, kecuali jika diperlukan periode penyimpanan yang lebih lama untuk kepatuhan hukum, penyelesaian sengketa, atau tujuan bisnis yang sah lainnya.
              </p>
              
              <h2 className="text-xl font-semibold text-auction-blue mt-8">6. Hak Privasi Anda</h2>
              <p>
                Tergantung pada yurisdiksi Anda, Anda mungkin memiliki hak tertentu terkait dengan data pribadi Anda, termasuk:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Mengakses data pribadi yang kami simpan tentang Anda.</li>
                <li>Mengoreksi data yang tidak akurat atau tidak lengkap.</li>
                <li>Menghapus data Anda dalam keadaan tertentu.</li>
                <li>Membatasi atau menolak pemrosesan data Anda.</li>
                <li>Meminta transfer data Anda ke pihak ketiga.</li>
                <li>Mencabut persetujuan Anda untuk pemrosesan data.</li>
              </ul>
              <p>
                Untuk menggunakan hak-hak ini, silakan hubungi kami melalui informasi kontak yang disediakan di bawah.
              </p>
              
              <h2 className="text-xl font-semibold text-auction-blue mt-8">7. Cookie dan Teknologi Pelacakan</h2>
              <p>
                Kami menggunakan cookie dan teknologi pelacakan serupa untuk mengumpulkan informasi tentang aktivitas dan interaksi Anda dengan situs kami. Ini membantu kami meningkatkan pengalaman pengguna, menganalisis tren, dan mengelola platform. Anda dapat mengatur browser Anda untuk menolak semua atau beberapa cookie, tetapi ini dapat memengaruhi fungsi situs.
              </p>
              
              <h2 className="text-xl font-semibold text-auction-blue mt-8">8. Perubahan pada Kebijakan Privasi</h2>
              <p>
                Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu untuk mencerminkan praktik informasi kami yang diperbarui atau perubahan lain dalam bisnis kami. Kami akan memberitahu Anda tentang perubahan penting dengan memposting versi baru di situs kami dan/atau dengan mengirimkan notifikasi. Kami mendorong Anda untuk meninjau halaman ini secara berkala untuk mendapatkan informasi terbaru tentang praktik privasi kami.
              </p>
              
              <h2 className="text-xl font-semibold text-auction-blue mt-8">9. Kontak</h2>
              <p>
                Jika Anda memiliki pertanyaan atau kekhawatiran tentang Kebijakan Privasi ini atau praktik data kami, silakan hubungi:
              </p>
              <address className="not-italic mt-2">
                Petugas Perlindungan Data<br />
                LelangMobil.com<br />
                Jl. Sudirman No. 123, Menara LelangMobil<br />
                Jakarta Pusat, 10220<br />
                Email: privacy@lelangmobil.com<br />
                Telepon: +62 21 1234 5678
              </address>
              
              <div className="mt-10 text-center">
                <p className="text-gray-500 italic">
                  Terakhir diperbarui: 1 Januari 2025
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Privacy;
