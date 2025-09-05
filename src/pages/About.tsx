
import React, { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TrustBadge from '@/components/TrustBadge';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, Users, Car, Clock, CheckCircle, MapPin } from 'lucide-react';
import { AspectRatio } from '@/components/ui/aspect-ratio';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'LelangMobil.com - Tentang Kami | Platform Lelang Mobil Terpercaya';
  }, []);

  const teamMembers = [
    {
      name: 'Budi Santoso',
      role: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256'
    },
    {
      name: 'Dian Permata',
      role: 'Chief Operating Officer',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=256'
    },
    {
      name: 'Arif Rahman',
      role: 'Chief Technology Officer',
      image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=256'
    },
    {
      name: 'Maya Wijaya',
      role: 'Marketing Director',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=256'
    }
  ];

  const milestones = [
    {
      year: 2020,
      title: 'Awal Mula',
      description: 'LelangMobil.com didirikan dengan tujuan menciptakan platform lelang mobil yang transparan di Indonesia.'
    },
    {
      year: 2021,
      title: 'Pertumbuhan Pesat',
      description: 'Mencapai 10.000 pengguna aktif dan lebih dari 500 lelang mobil sukses.'
    },
    {
      year: 2022,
      title: 'Ekspansi Nasional',
      description: 'Membuka kantor cabang di 5 kota besar Indonesia dan kemitraan dengan dealer resmi.'
    },
    {
      year: 2023,
      title: 'Inovasi Digital',
      description: 'Meluncurkan aplikasi mobile dan sistem verifikasi digital untuk mempercepat proses.'
    },
    {
      year: 2025,
      title: 'Transformasi Modern',
      description: 'Pembaruan platform dengan teknologi terkini dan pengalaman pengguna yang lebih baik.'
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
              Tentang LelangMobil.com
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto"
            >
              Platform lelang mobil terpercaya dengan integritas dan transparansi yang mengutamakan kepuasan pelanggan
            </motion.p>
          </div>
        </section>

        {/* Vision Mission Section */}
        <section className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-auction-blue mb-4">Visi Kami</h2>
                <p className="text-gray-600">
                  Menjadi platform lelang mobil terpercaya nomor 1 di Indonesia yang menghubungkan penjual dan pembeli 
                  dengan cara yang transparan, aman, dan efisien.
                </p>
              </div>
              
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-auction-blue mb-4">Misi Kami</h2>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                    <span>Menyediakan platform lelang mobil yang transparan dan adil bagi semua pihak.</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                    <span>Memastikan setiap kendaraan yang dilelang telah melalui inspeksi ketat.</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                    <span>Memberikan pengalaman lelang yang aman dan nyaman bagi pengguna.</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                    <span>Terus berinovasi demi meningkatkan layanan dan pengalaman pengguna.</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7 }}
                className="bg-white p-8 rounded-2xl shadow-xl relative z-10"
              >
                <TrustBadge />
              </motion.div>
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-gradient-to-br from-auction-light-blue/20 to-auction-blue/30 rounded-full blur-2xl -z-0"></div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-auction-blue mb-4">
                Mengapa Memilih LelangMobil.com?
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Lebih dari sekedar platform lelang mobil, kami menawarkan nilai tambah yang membedakan kami dari yang lain
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-xl shadow-md border border-gray-100"
              >
                <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <ShieldCheck className="h-7 w-7 text-auction-blue" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Terpercaya & Aman</h3>
                <p className="text-gray-600">
                  Platform lelang mobil dengan sertifikasi resmi dari Kementerian Perdagangan Republik Indonesia yang menjamin keamanan transaksi.
                </p>
              </motion.div>
              
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-xl shadow-md border border-gray-100"
              >
                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <Car className="h-7 w-7 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Kualitas Terjamin</h3>
                <p className="text-gray-600">
                  Setiap mobil yang masuk ke platform kami melalui inspeksi ketat oleh tim ahli berpengalaman kami.
                </p>
              </motion.div>
              
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-xl shadow-md border border-gray-100"
              >
                <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mb-4">
                  <Clock className="h-7 w-7 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Proses Cepat</h3>
                <p className="text-gray-600">
                  Sistem lelang yang efisien dengan dukungan tim admin yang siap membantu 24/7 untuk setiap proses.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-auction-blue mb-4">
              Tim Kami
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Dibalik kesuksesan LelangMobil.com terdapat tim profesional yang berdedikasi tinggi
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl overflow-hidden shadow-md"
              >
                <AspectRatio ratio={1/1}>
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="object-cover w-full h-full"
                  />
                </AspectRatio>
                <div className="p-4 text-center">
                  <h3 className="font-semibold text-lg">{member.name}</h3>
                  <p className="text-gray-600">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Our Journey */}
        <section className="bg-gradient-to-r from-auction-blue to-auction-light-blue py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Perjalanan Kami
              </h2>
              <p className="text-white/90 max-w-2xl mx-auto">
                Berawal dari ide sederhana hingga menjadi platform lelang mobil terdepan di Indonesia
              </p>
            </div>
            
            <div className="relative">
              <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-white/30"></div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="relative bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white"
                  >
                    <div className="lg:absolute lg:-top-10 lg:left-1/2 lg:transform lg:-translate-x-1/2 bg-white text-auction-blue font-bold text-xl py-2 px-4 rounded-lg shadow-lg mb-4 lg:mb-0">
                      {milestone.year}
                    </div>
                    <div className="lg:mt-6">
                      <h3 className="text-xl font-semibold mb-2">{milestone.title}</h3>
                      <p className="text-white/80">{milestone.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Office Location */}
        <section className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-auction-blue mb-6">
                Kantor Pusat
              </h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <MapPin className="h-6 w-6 text-auction-blue mt-1 mr-3" />
                  <div>
                    <h3 className="font-semibold text-lg">Jakarta (Headquarters)</h3>
                    <p className="text-gray-600">
                      Jl. Sudirman No. 123, Menara LelangMobil Lt. 15<br />
                      Jakarta Pusat, 10220<br />
                      Indonesia
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Users className="h-6 w-6 text-auction-blue mr-3" />
                  <div>
                    <span className="font-semibold">Jam Operasional:</span> Senin - Jumat, 09:00 - 17:00 WIB
                  </div>
                </div>
              </div>
              
              <div className="mt-8 space-y-4">
                <h3 className="font-semibold text-lg">Kantor Cabang:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <MapPin className="h-5 w-5 text-auction-light-blue mt-0.5 mr-2" />
                    <span>Surabaya - Jl. Mayjen Sungkono No. 45, Surabaya</span>
                  </li>
                  <li className="flex items-start">
                    <MapPin className="h-5 w-5 text-auction-light-blue mt-0.5 mr-2" />
                    <span>Bandung - Jl. Asia Afrika No. 67, Bandung</span>
                  </li>
                  <li className="flex items-start">
                    <MapPin className="h-5 w-5 text-auction-light-blue mt-0.5 mr-2" />
                    <span>Medan - Jl. Imam Bonjol No. 32, Medan</span>
                  </li>
                  <li className="flex items-start">
                    <MapPin className="h-5 w-5 text-auction-light-blue mt-0.5 mr-2" />
                    <span>Makassar - Jl. Pengayoman No. 78, Makassar</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="rounded-xl overflow-hidden shadow-xl"
              >
                <img 
                  src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1000" 
                  alt="Kantor LelangMobil.com"
                  className="w-full h-auto"
                />
              </motion.div>
              <div className="absolute -bottom-4 -right-4 w-1/2 h-1/2 bg-auction-light-blue/20 rounded-full blur-3xl -z-10"></div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-br from-auction-blue via-auction-light-blue to-blue-400 py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Bergabung dengan LelangMobil.com
            </h2>
            <p className="text-white/90 max-w-2xl mx-auto mb-8">
              Jadilah bagian dari revolusi lelang mobil di Indonesia. Daftar sekarang dan nikmati pengalaman bertransaksi mobil yang transparan dan aman.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/register" 
                className="bg-white text-auction-blue font-semibold px-6 py-3 rounded-full shadow-lg"
              >
                Daftar Sekarang
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/contact" 
                className="bg-transparent border-2 border-white text-white font-semibold px-6 py-3 rounded-full"
              >
                Hubungi Kami
              </motion.a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
