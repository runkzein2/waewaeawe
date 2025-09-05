
import React, { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Terms = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'LelangMobil.com - Syarat & Ketentuan';
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-auction-blue to-auction-light-blue py-12">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Syarat & Ketentuan
            </h1>
            <p className="text-white/90 max-w-3xl mx-auto">
              Berlaku efektif sejak 1 Januari 2025
            </p>
          </div>
        </section>

        {/* Terms Content */}
        <section className="container mx-auto px-4 py-12">
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 md:p-8">
            <div className="prose prose-lg max-w-none">
              <p>
                Selamat datang di LelangMobil.com. Syarat dan ketentuan berikut mengatur penggunaan situs web dan layanan LelangMobil.com. Dengan mengakses atau menggunakan layanan kami, Anda menyetujui untuk terikat oleh syarat dan ketentuan ini. Harap baca dengan seksama.
              </p>
              
              <h2 className="text-xl font-semibold text-auction-blue mt-8">1. Definisi</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>"LelangMobil.com", "Kami", "Platform" merujuk pada situs web LelangMobil.com dan layanannya.</li>
                <li>"Pengguna", "Anda" merujuk pada individu atau entitas yang mengakses atau menggunakan layanan.</li>
                <li>"Penjual" merujuk pada pengguna yang menawarkan kendaraan untuk dilelang.</li>
                <li>"Pembeli" merujuk pada pengguna yang berpartisipasi dalam lelang dan/atau membeli kendaraan.</li>
                <li>"Kendaraan" merujuk pada mobil atau kendaraan lain yang ditawarkan untuk dilelang.</li>
              </ul>
              
              <h2 className="text-xl font-semibold text-auction-blue mt-8">2. Pendaftaran Akun</h2>
              <ol className="list-decimal pl-5 space-y-2">
                <li>Untuk menggunakan layanan kami, Anda harus membuat akun dengan memberikan informasi yang akurat dan lengkap.</li>
                <li>Anda bertanggung jawab untuk menjaga kerahasiaan informasi akun Anda, termasuk kata sandi.</li>
                <li>Anda harus minimal berusia 18 tahun dan memiliki kapasitas hukum untuk mengikat kontrak.</li>
                <li>Anda setuju untuk segera memberitahu kami jika ada penggunaan tidak sah atas akun Anda.</li>
                <li>Kami berhak menolak layanan, menghapus akun, atau membatalkan transaksi atas kebijakan kami.</li>
              </ol>
              
              <h2 className="text-xl font-semibold text-auction-blue mt-8">3. Aturan Lelang</h2>
              <ol className="list-decimal pl-5 space-y-2">
                <li>Semua penawaran bersifat mengikat dan tidak dapat dibatalkan.</li>
                <li>Lelang memiliki waktu mulai dan berakhir yang ditetapkan.</li>
                <li>Penawar tertinggi saat lelang berakhir adalah pemenang lelang.</li>
                <li>Jika tidak ada penawaran yang mencapai harga minimum (reserve price), lelang dianggap tidak berhasil.</li>
                <li>Platform berhak membatalkan penawaran yang mencurigakan atau tidak sah.</li>
                <li>Untuk melakukan penawaran, Anda harus memiliki saldo yang cukup.</li>
                <li>Penambahan waktu otomatis mungkin berlaku jika penawaran diterima mendekati waktu berakhir lelang.</li>
              </ol>
              
              <h2 className="text-xl font-semibold text-auction-blue mt-8">4. Tanggung Jawab Penjual</h2>
              <ol className="list-decimal pl-5 space-y-2">
                <li>Penjual harus memberikan informasi akurat dan lengkap tentang kendaraan.</li>
                <li>Penjual harus memiliki hak untuk menjual kendaraan dan kendaraan harus bebas dari masalah hukum.</li>
                <li>Penjual bertanggung jawab untuk memfasilitasi inspeksi kendaraan jika diperlukan.</li>
                <li>Penjual setuju untuk membayar komisi platform sesuai dengan tarif yang berlaku.</li>
                <li>Penjual bertanggung jawab untuk menyelesaikan proses serah terima dan dokumen setelah lelang berhasil.</li>
              </ol>
              
              <h2 className="text-xl font-semibold text-auction-blue mt-8">5. Tanggung Jawab Pembeli</h2>
              <ol className="list-decimal pl-5 space-y-2">
                <li>Pembeli bertanggung jawab untuk melakukan due diligence sebelum menawar.</li>
                <li>Penawaran yang diajukan bersifat mengikat secara hukum.</li>
                <li>Pembeli yang memenangkan lelang wajib menyelesaikan pembayaran dalam waktu yang ditentukan.</li>
                <li>Pembeli bertanggung jawab untuk biaya tambahan seperti pajak, biaya transfer, dan biaya lainnya.</li>
                <li>Kegagalan menyelesaikan pembayaran dapat mengakibatkan penalti dan tindakan hukum.</li>
              </ol>
              
              <h2 className="text-xl font-semibold text-auction-blue mt-8">6. Pembayaran dan Biaya</h2>
              <ol className="list-decimal pl-5 space-y-2">
                <li>Untuk melakukan penawaran, Anda harus melakukan top up saldo.</li>
                <li>Top up saldo diverifikasi oleh admin sebelum dikreditkan ke akun Anda.</li>
                <li>Platform mengenakan komisi dari penjual dan/atau pembeli sesuai dengan tarif yang berlaku.</li>
                <li>Pembeli yang memenangkan lelang harus menyelesaikan pembayaran penuh dalam waktu 3 hari kerja.</li>
                <li>Metode pembayaran yang diterima tercantum di platform dan dapat berubah sewaktu-waktu.</li>
              </ol>
              
              {/* More terms sections would go here... */}
              
              <h2 className="text-xl font-semibold text-auction-blue mt-8">7. Inspeksi dan Kondisi Kendaraan</h2>
              <p>
                Meskipun kami melakukan inspeksi pada kendaraan, kami tidak menjamin kondisi kendaraan secara menyeluruh. Pembeli didorong untuk melakukan inspeksi sendiri sebelum menawar. Kendaraan dijual "sebagaimana adanya" tanpa jaminan tersurat maupun tersirat kecuali dinyatakan secara khusus.
              </p>
              
              <h2 className="text-xl font-semibold text-auction-blue mt-8">8. Perubahan Syarat dan Ketentuan</h2>
              <p>
                Kami berhak mengubah syarat dan ketentuan ini sewaktu-waktu. Perubahan akan berlaku segera setelah diposting di situs. Penggunaan berkelanjutan atas layanan kami setelah perubahan tersebut merupakan penerimaan Anda atas syarat yang diubah.
              </p>
              
              <h2 className="text-xl font-semibold text-auction-blue mt-8">9. Kontak</h2>
              <p>
                Jika Anda memiliki pertanyaan atau kekhawatiran tentang Syarat & Ketentuan ini, silakan hubungi kami di:
              </p>
              <address className="not-italic mt-2">
                LelangMobil.com<br />
                Jl. Sudirman No. 123, Menara LelangMobil<br />
                Jakarta Pusat, 10220<br />
                Email: legal@lelangmobil.com<br />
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

export default Terms;
