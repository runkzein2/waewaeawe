
import React, { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { HelpCircle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const Faq = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'LelangMobil.com - Pertanyaan yang Sering Diajukan';
  }, []);

  const faqs = [
    {
      category: "Umum",
      questions: [
        {
          question: "Apa itu LelangMobil.com?",
          answer: "LelangMobil.com adalah platform lelang mobil online terpercaya di Indonesia yang menghubungkan penjual dan pembeli mobil melalui sistem lelang yang transparan, aman, dan efisien."
        },
        {
          question: "Bagaimana cara kerja LelangMobil.com?",
          answer: "Penjual mendaftarkan kendaraan mereka, tim kami melakukan inspeksi dan verifikasi, kemudian mobil dilelang secara online dengan waktu yang ditentukan. Pembeli dapat menawar hingga batas waktu lelang berakhir dan penawar tertinggi memenangkan lelang."
        },
        {
          question: "Apakah LelangMobil.com terpercaya?",
          answer: "Ya, LelangMobil.com adalah platform lelang mobil resmi yang terdaftar di Kementerian Perdagangan Republik Indonesia dan memiliki sertifikasi dari berbagai lembaga terkait. Kami juga menerapkan sistem keamanan berlapis untuk melindungi setiap transaksi."
        },
        {
          question: "Siapa yang dapat menggunakan LelangMobil.com?",
          answer: "Siapa saja yang berusia 18 tahun ke atas dengan kartu identitas yang valid dapat mendaftar dan berpartisipasi dalam lelang di platform kami, baik sebagai penjual maupun pembeli."
        }
      ]
    },
    {
      category: "Pendaftaran & Akun",
      questions: [
        {
          question: "Bagaimana cara mendaftar di LelangMobil.com?",
          answer: "Klik tombol 'Daftar' di pojok kanan atas, isi formulir dengan data diri yang valid, verifikasi email Anda, dan lengkapi dokumen yang diperlukan. Setelah verifikasi selesai, akun Anda akan aktif."
        },
        {
          question: "Dokumen apa yang diperlukan untuk mendaftar?",
          answer: "Untuk pendaftaran awal, Anda memerlukan KTP, alamat email aktif, dan nomor telepon. Untuk melakukan transaksi, dokumen tambahan mungkin diperlukan seperti NPWP, rekening bank, dan SIM."
        },
        {
          question: "Bagaimana cara reset password jika saya lupa?",
          answer: "Klik 'Lupa Password' di halaman login, masukkan email terdaftar Anda, dan ikuti petunjuk yang dikirim ke email untuk mengatur ulang password Anda."
        },
        {
          question: "Apakah data pribadi saya aman?",
          answer: "Ya, kami menerapkan enkripsi data dan kebijakan privasi yang ketat untuk melindungi informasi pribadi pengguna. Data Anda tidak akan dibagikan kepada pihak ketiga tanpa persetujuan Anda."
        }
      ]
    },
    {
      category: "Penawaran & Lelang",
      questions: [
        {
          question: "Bagaimana cara melakukan penawaran?",
          answer: "Setelah login, pilih mobil yang ingin Anda tawar, pastikan saldo Anda mencukupi, masukkan jumlah penawaran Anda (minimal sesuai kenaikan yang ditentukan), dan klik 'Tawar'. Anda akan menerima konfirmasi jika penawaran berhasil."
        },
        {
          question: "Apakah saya bisa membatalkan penawaran?",
          answer: "Tidak, setiap penawaran yang sudah diajukan tidak dapat dibatalkan. Pastikan Anda yakin dengan jumlah yang Anda tawarkan sebelum mengklik tombol 'Tawar'."
        },
        {
          question: "Apa yang terjadi jika saya menang lelang?",
          answer: "Jika Anda menjadi penawar tertinggi saat lelang berakhir, Anda akan menerima notifikasi dan email konfirmasi. Tim kami akan menghubungi Anda untuk proses pembayaran sisa harga dan penyelesaian administrasi."
        },
        {
          question: "Bagaimana jika saya tidak jadi membeli setelah menang lelang?",
          answer: "Jika Anda tidak melanjutkan transaksi setelah menang lelang, deposit akan hangus dan Anda mungkin dikenakan penalti sesuai dengan syarat dan ketentuan yang berlaku."
        }
      ]
    },
    {
      category: "Pembayaran & Saldo",
      questions: [
        {
          question: "Bagaimana cara melakukan top up saldo?",
          answer: "Klik ikon saldo di bagian header, pilih 'Top Up', tentukan jumlah yang ingin Anda top up, pilih metode pembayaran, lakukan pembayaran sesuai instruksi, dan tunggu konfirmasi dari admin."
        },
        {
          question: "Berapa lama proses verifikasi top up?",
          answer: "Proses verifikasi top up umumnya memakan waktu 1-24 jam kerja, tergantung pada metode pembayaran yang Anda pilih. Transfer bank biasanya lebih cepat diverifikasi dibanding metode lainnya."
        },
        {
          question: "Metode pembayaran apa saja yang tersedia?",
          answer: "Saat ini kami menerima pembayaran melalui transfer bank (BCA, Mandiri, BNI, BRI), e-wallet (OVO, GoPay, Dana), dan virtual account. Kami terus berupaya menambah opsi pembayaran untuk kenyamanan pengguna."
        },
        {
          question: "Bagaimana cara menarik saldo yang tersisa?",
          answer: "Masuk ke menu 'Saldo', pilih 'Tarik Dana', masukkan jumlah yang ingin ditarik dan informasi rekening bank Anda. Proses penarikan umumnya memakan waktu 1-3 hari kerja."
        }
      ]
    },
    {
      category: "Kendaraan & Inspeksi",
      questions: [
        {
          question: "Bagaimana cara memeriksa kondisi mobil sebelum menawar?",
          answer: "Setiap mobil dilengkapi dengan laporan inspeksi detail dan foto-foto dari berbagai sudut. Untuk mobil tertentu, kami juga menyediakan jadwal inspeksi langsung yang bisa Anda ikuti."
        },
        {
          question: "Apakah mobil yang dilelang memiliki garansi?",
          answer: "Mobil yang dilelang melalui LelangMobil.com memiliki garansi mesin dan transmisi selama 30 hari setelah serah terima. Detail garansi bisa berbeda untuk setiap kendaraan dan tercantum di halaman detail mobil."
        },
        {
          question: "Apakah semua mobil bebas dari masalah hukum?",
          answer: "Ya, semua mobil yang masuk ke platform kami telah melalui proses verifikasi hukum dan administratif. Kami memastikan bahwa setiap kendaraan bebas dari masalah hukum dan sengketa kepemilikan."
        },
        {
          question: "Bagaimana cara menjual mobil di LelangMobil.com?",
          answer: "Daftar sebagai penjual, lengkapi informasi mobil Anda dengan detail, jadwalkan inspeksi dengan tim kami, tentukan harga awal dan harga minimum, dan setelah disetujui, mobil Anda akan masuk dalam jadwal lelang."
        }
      ]
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-auction-blue to-auction-light-blue py-16 md:py-24">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[url('/pattern-bg.svg')] bg-repeat"></div>
          </div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-5xl font-bold text-white mb-6"
            >
              Pertanyaan yang Sering Diajukan
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto"
            >
              Temukan jawaban untuk pertanyaan umum seputar lelang mobil di platform kami
            </motion.p>
          </div>
        </section>

        {/* FAQ Content */}
        <section className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-1">
              <div className="sticky top-24 bg-white rounded-xl shadow-md border border-gray-100 p-4">
                <h3 className="text-lg font-semibold mb-4 text-auction-blue">Kategori</h3>
                <nav className="space-y-2">
                  {faqs.map((category, index) => (
                    <a 
                      key={index}
                      href={`#${category.category.toLowerCase().replace(/\s+/g, '-')}`}
                      className="block px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      {category.category}
                    </a>
                  ))}
                </nav>
              </div>
            </div>
            
            <div className="md:col-span-3">
              {faqs.map((category, categoryIndex) => (
                <div 
                  key={categoryIndex} 
                  id={category.category.toLowerCase().replace(/\s+/g, '-')}
                  className="mb-12"
                >
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <h2 className="text-2xl font-bold text-auction-blue mb-6 flex items-center">
                      <HelpCircle className="mr-2 h-6 w-6" />
                      {category.category}
                    </h2>
                    
                    <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
                      <Accordion type="single" collapsible className="w-full">
                        {category.questions.map((item, itemIndex) => (
                          <AccordionItem key={itemIndex} value={`item-${categoryIndex}-${itemIndex}`}>
                            <AccordionTrigger className="px-6 py-4 hover:bg-gray-50 text-left font-medium">
                              {item.question}
                            </AccordionTrigger>
                            <AccordionContent className="px-6 pb-4 pt-0">
                              <p className="text-gray-700">{item.answer}</p>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>
                  </motion.div>
                </div>
              ))}
              
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 mt-8">
                <h3 className="text-lg font-semibold text-auction-blue mb-3">Tidak menemukan jawaban yang Anda cari?</h3>
                <p className="text-gray-700 mb-4">
                  Hubungi tim dukungan pelanggan kami untuk bantuan lebih lanjut
                </p>
                <div className="flex flex-wrap gap-4">
                  <a 
                    href="/contact" 
                    className="bg-auction-blue hover:bg-opacity-90 text-white px-4 py-2 rounded-lg shadow-sm"
                  >
                    Kontak Kami
                  </a>
                  <a 
                    href="mailto:support@lelangmobil.com" 
                    className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg shadow-sm hover:bg-gray-50"
                  >
                    Email Support
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Faq;
