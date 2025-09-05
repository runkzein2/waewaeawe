
import React, { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TrustBadge from '@/components/TrustBadge';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Star, AlertCircle, HelpCircle, Calendar, CheckCircle } from 'lucide-react';

const HowItWorks = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'LelangMobil.com - Cara Kerja Lelang Mobil Terpercaya';
  }, []);

  const steps = [
    {
      title: "Daftar & Verifikasi",
      description: "Buat akun dan lakukan verifikasi identitas untuk memulai",
      icon: Shield,
      color: "bg-blue-500"
    },
    {
      title: "Top Up Saldo",
      description: "Isi saldo akun yang akan diverifikasi oleh admin",
      icon: Star,
      color: "bg-green-500"
    },
    {
      title: "Pilih Mobil",
      description: "Temukan mobil impian dari koleksi mobil berkualitas kami",
      icon: CheckCircle,
      color: "bg-purple-500"
    },
    {
      title: "Ikuti Lelang",
      description: "Berikan penawaran terbaik Anda untuk mobil pilihan",
      icon: Calendar,
      color: "bg-orange-500"
    },
    {
      title: "Menangkan Lelang",
      description: "Jika menjadi penawar tertinggi, mobil akan menjadi milik Anda",
      icon: ArrowRight,
      color: "bg-red-500"
    }
  ];

  const faqs = [
    {
      question: "Bagaimana cara memulai penawaran?",
      answer: "Untuk memulai penawaran, Anda perlu mendaftar dan melakukan verifikasi akun. Setelah itu, lakukan top up saldo dan mulailah menawar pada lelang yang aktif."
    },
    {
      question: "Apa yang terjadi jika saya memenangkan lelang?",
      answer: "Jika Anda menjadi penawar tertinggi saat lelang berakhir, Anda akan dihubungi oleh tim kami untuk proses pembayaran sisa harga dan penyelesaian administrasi."
    },
    {
      question: "Bagaimana proses verifikasi mobil dilakukan?",
      answer: "Setiap mobil melalui proses inspeksi menyeluruh oleh tim ahli kami. Kami memastikan kondisi fisik, mesin, dan dokumen lengkap sebelum dilelang."
    },
    {
      question: "Berapa lama proses serah terima mobil?",
      answer: "Setelah pembayaran lunas, proses serah terima dapat dilakukan dalam waktu 1-3 hari kerja tergantung lokasi dan ketersediaan."
    },
    {
      question: "Apakah saya bisa memeriksa mobil sebelum lelang?",
      answer: "Ya, kami menyediakan jadwal inspeksi untuk calon pembeli yang ingin melihat kondisi mobil secara langsung sebelum lelang dimulai."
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
              Cara Kerja LelangMobil.com
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto"
            >
              Platform lelang mobil terpercaya dengan proses yang transparan dan mudah
            </motion.p>
          </div>
        </section>

        {/* Process Steps */}
        <section className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-auction-blue mb-4">
              Proses Lelang yang Mudah
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Ikuti langkah-langkah sederhana berikut untuk mendapatkan mobil impian Anda melalui LelangMobil.com
            </p>
          </div>

          <div className="relative">
            {/* Connector Line */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-auction-blue to-auction-light-blue transform -translate-y-1/2 z-0"></div>

            {/* Steps */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
              {steps.map((step, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col items-center"
                >
                  <div className={`w-16 h-16 ${step.color} rounded-full flex items-center justify-center shadow-lg mb-4`}>
                    <step.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-center">
                    <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                    <p className="text-gray-600 text-sm">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-auction-blue mb-6">
                  Mengapa Memilih LelangMobil.com?
                </h2>
                <p className="text-gray-600 mb-8">
                  LelangMobil.com adalah platform lelang mobil terpercaya dengan berbagai keunggulan yang menjamin kepuasan dan keamanan Anda.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-4">
                      <Shield className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">100% Terpercaya</h3>
                      <p className="text-gray-600 text-sm">Seluruh proses lelang transparan dan diawasi oleh tim profesional kami</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                      <Shield className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Mobil Berkualitas</h3>
                      <p className="text-gray-600 text-sm">Setiap mobil telah melalui inspeksi ketat oleh tim ahli kami</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                      <Shield className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Transaksi Aman</h3>
                      <p className="text-gray-600 text-sm">Pembayaran dilakukan melalui sistem yang aman dan terpercaya</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                      <Shield className="h-5 w-5 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Tim Support 24/7</h3>
                      <p className="text-gray-600 text-sm">Tim kami siap membantu Anda kapanpun dibutuhkan</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <TrustBadge className="w-full max-w-md" />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-auction-blue mb-4">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Temukan jawaban untuk pertanyaan umum tentang lelang mobil di platform kami
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {faqs.map((faq, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
              >
                <div className="flex items-start mb-3">
                  <HelpCircle className="h-6 w-6 text-auction-blue mr-3 flex-shrink-0" />
                  <h3 className="font-semibold">{faq.question}</h3>
                </div>
                <p className="text-gray-600 pl-9">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-auction-dark to-auction-blue py-16 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">
              Siap Memulai Lelang Bersama Kami?
            </h2>
            <p className="max-w-2xl mx-auto mb-8 text-white/90">
              Bergabunglah dengan ribuan pengguna yang telah menemukan mobil impian mereka melalui LelangMobil.com
            </p>
            <div className="flex flex-col md:flex-row justify-center gap-4">
              <motion.a 
                href="/register"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-white text-auction-blue font-medium rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Daftar Sekarang
              </motion.a>
              <motion.a 
                href="/vehicles"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-transparent border-2 border-white text-white font-medium rounded-lg hover:bg-white/10 transition-all duration-300"
              >
                Lihat Lelang Aktif
              </motion.a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default HowItWorks;
