
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FeaturedAuction from '@/components/FeaturedAuction';
import VehicleCard from '@/components/VehicleCard';
import SearchBar from '@/components/SearchBar';
import TrustBadge from '@/components/TrustBadge';
import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, ShieldCheck, Clock, Car, DollarSign, Star } from 'lucide-react';
import { 
  getFeaturedVehicles, 
  getActiveVehicles, 
  getEndingSoonVehicles 
} from '@/data/vehicles';
import { AuthProvider } from '@/contexts/AuthContext';

const featuresData = [
  {
    icon: Car,
    title: "Mobil Berkualitas",
    description: "Semua mobil telah melalui inspeksi ketat oleh tim ahli kami"
  },
  {
    icon: ShieldCheck,
    title: "Transaksi Aman",
    description: "Sistem pembayaran escrow yang aman dan terpercaya"
  },
  {
    icon: Clock, 
    title: "Proses Cepat",
    description: "Proses administrasi dan serah terima yang cepat"
  },
  {
    icon: DollarSign,
    title: "Harga Terbaik",
    description: "Dapatkan harga terbaik melalui sistem lelang transparan"
  }
];

const Index = () => {
  const featuredVehicles = getFeaturedVehicles();
  const activeVehicles = getActiveVehicles().slice(0, 6);
  const endingSoonVehicles = getEndingSoonVehicles().slice(0, 3);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'MobileLelang - Lelang Mobil Terpercaya di Indonesia';
  }, []);

  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        
        <main className="flex-grow">
          {/* Hero Section with Featured Vehicle */}
          <section className="container mx-auto px-4 py-6 lg:py-12">
            <div className="grid grid-cols-1 lg:grid-cols-7 gap-6">
              <div className="lg:col-span-5">
                {featuredVehicles.length > 0 && (
                  <FeaturedAuction vehicle={featuredVehicles[0]} />
                )}
              </div>
              <div className="lg:col-span-2 space-y-6">
                <TrustBadge className="w-full" />
                
                <div className="bg-white rounded-lg shadow-lg border border-gray-100 p-6">
                  <h3 className="text-lg font-bold mb-3">Kenapa Memilih Kami?</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <ShieldCheck className="h-5 w-5 text-green-600 mt-0.5 mr-2" />
                      <span className="text-sm">100% Legal & Terdaftar Resmi</span>
                    </li>
                    <li className="flex items-start">
                      <ShieldCheck className="h-5 w-5 text-green-600 mt-0.5 mr-2" />
                      <span className="text-sm">Terjamin Bebas dari Masalah Hukum</span>
                    </li>
                    <li className="flex items-start">
                      <ShieldCheck className="h-5 w-5 text-green-600 mt-0.5 mr-2" />
                      <span className="text-sm">Inspeksi Ketat oleh Tim Ahli</span>
                    </li>
                    <li className="flex items-start">
                      <ShieldCheck className="h-5 w-5 text-green-600 mt-0.5 mr-2" />
                      <span className="text-sm">Bantuan Proses Administrasi</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Search Section */}
          <section className="bg-gradient-to-r from-auction-blue to-auction-light-blue py-12">
            <div className="container mx-auto px-4">
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Temukan Mobil Impian Anda</h2>
                <p className="text-gray-100 max-w-2xl mx-auto">
                  Cari di koleksi eksklusif kami yang berisi mobil premium berkualitas untuk dilelang.
                </p>
              </div>
              <div className="max-w-3xl mx-auto">
                <SearchBar />
              </div>
            </div>
          </section>

          {/* Active Auctions Section */}
          <section className="container mx-auto px-4 py-12">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-2xl font-bold text-auction-blue">Lelang Aktif</h2>
                <p className="text-gray-600">Lelang yang sedang berlangsung saat ini</p>
              </div>
              <Link to="/vehicles">
                <Button variant="ghost" className="text-auction-blue hover:text-auction-light-blue">
                  Lihat Semua
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeVehicles.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          </section>

          {/* Ending Soon Section */}
          <section className="bg-white py-12">
            <div className="container mx-auto px-4">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-auction-blue">Segera Berakhir</h2>
                  <p className="text-gray-600">Jangan lewatkan kesempatan terakhir!</p>
                </div>
                <Link to="/vehicles?ending=soon">
                  <Button variant="ghost" className="text-auction-blue hover:text-auction-light-blue">
                    Lihat Semua
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {endingSoonVehicles.map((vehicle) => (
                  <VehicleCard key={vehicle.id} vehicle={vehicle} />
                ))}
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl md:text-3xl font-bold text-center text-auction-blue mb-4">
                Keunggulan MobileLelang
              </h2>
              <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                Platform lelang mobil terpercaya dengan berbagai keunggulan untuk menjamin kepuasan Anda
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {featuresData.map((feature, index) => (
                  <div key={index} className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                      <feature.icon className="h-6 w-6 text-auction-light-blue" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* How It Works Section */}
          <section className="container mx-auto px-4 py-16">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-auction-blue mb-4">
              Cara Kerja MobileLelang
            </h2>
            <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
              Ikuti 3 langkah mudah untuk mendapatkan mobil impian Anda dengan harga terbaik
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              <div className="hidden md:block absolute top-24 left-1/4 w-1/2 border-t-2 border-dashed border-gray-300 z-0"></div>
              
              <div className="text-center p-6 bg-white rounded-xl shadow-md border border-gray-100 z-10 hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-r from-auction-blue to-auction-light-blue text-white rounded-full flex items-center justify-center mx-auto mb-4 relative">
                  <span className="text-xl font-bold">1</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Jelajahi Lelang</h3>
                <p className="text-gray-600">
                  Telusuri berbagai mobil premium kami dan temukan mobil impian Anda.
                </p>
              </div>
              
              <div className="text-center p-6 bg-white rounded-xl shadow-md border border-gray-100 z-10 hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-r from-auction-blue to-auction-light-blue text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold">2</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Top Up & Tawar</h3>
                <p className="text-gray-600">
                  Daftar akun, isi saldo, dan buat penawaran untuk mobil yang Anda inginkan.
                </p>
              </div>
              
              <div className="text-center p-6 bg-white rounded-xl shadow-md border border-gray-100 z-10 hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-r from-auction-blue to-auction-light-blue text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold">3</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Menang & Nikmati</h3>
                <p className="text-gray-600">
                  Jika penawaran Anda menang, selesaikan pembayaran dan nikmati mobil baru Anda.
                </p>
              </div>
            </div>
            
            <div className="text-center mt-10">
              <Link to="/how-it-works">
                <Button className="bg-auction-blue hover:bg-opacity-90">
                  Pelajari Lebih Lanjut Tentang Proses Kami
                </Button>
              </Link>
            </div>
          </section>

          {/* Testimonials Section */}
          <section className="bg-gradient-to-r from-auction-blue to-auction-light-blue py-16">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl md:text-3xl font-bold text-center text-white mb-4">
                Apa Kata Mereka?
              </h2>
              <p className="text-center text-gray-100 mb-12 max-w-2xl mx-auto">
                Testimoni dari pelanggan yang puas dengan layanan MobileLelang
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white rounded-xl p-6 shadow-md">
                    <div className="flex mb-4">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-700 mb-4">
                      "Proses lelang yang transparan dan sangat profesional. Saya berhasil mendapatkan mobil impian dengan harga yang sangat baik. Terima kasih MobileLelang!"
                    </p>
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gray-200 rounded-full mr-3"></div>
                      <div>
                        <p className="font-medium">Budi Santoso</p>
                        <p className="text-sm text-gray-500">Jakarta</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="bg-white py-16 border-t border-gray-100">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Ingin Menjual Mobil Anda?</h2>
              <p className="max-w-2xl mx-auto mb-8 text-gray-600">
                Daftarkan kendaraan Anda di platform kami dan jangkau ribuan pembeli potensial. Proses lelang kami memastikan Anda mendapatkan harga terbaik.
              </p>
              <Link to="/sell">
                <Button className="bg-auction-red hover:bg-opacity-90 text-white">
                  Jual Mobil Anda
                </Button>
              </Link>
            </div>
          </section>
          
          {/* Partners Section */}
          <section className="container mx-auto px-4 py-12">
            <h2 className="text-lg font-semibold text-center text-gray-600 mb-8">
              DIPERCAYA OLEH
            </h2>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="w-24 h-12 bg-gray-200 rounded flex items-center justify-center">
                  <span className="text-gray-400 text-xs">PARTNER {i}</span>
                </div>
              ))}
            </div>
          </section>
        </main>
        
        <Footer />
      </div>
    </AuthProvider>
  );
};

export default Index;
