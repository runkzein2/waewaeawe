
import { Link } from 'react-router-dom';
import { ShieldCheck, Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  return (
    <footer className="bg-auction-blue text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-white p-1 rounded">
                <ShieldCheck className="h-5 w-5 text-auction-blue" />
              </div>
              <span className="text-xl font-bold">MobileLelang</span>
            </div>
            <p className="text-gray-300 mb-4">
              Platform lelang mobil terpercaya dengan proses transparan dan aman. Temukan mobil impian atau jual mobil Anda dengan harga terbaik.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Tautan Cepat</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white transition-colors">Tentang Kami</Link>
              </li>
              <li>
                <Link to="/how-it-works" className="text-gray-300 hover:text-white transition-colors">Cara Kerja</Link>
              </li>
              <li>
                <Link to="/vehicles" className="text-gray-300 hover:text-white transition-colors">Lelang Aktif</Link>
              </li>
              <li>
                <Link to="/sell" className="text-gray-300 hover:text-white transition-colors">Jual Mobil</Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-300 hover:text-white transition-colors">FAQ</Link>
              </li>
            </ul>
          </div>
          
          {/* Legal */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/terms" className="text-gray-300 hover:text-white transition-colors">Syarat & Ketentuan</Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-300 hover:text-white transition-colors">Kebijakan Privasi</Link>
              </li>
              <li>
                <Link to="/refund" className="text-gray-300 hover:text-white transition-colors">Kebijakan Pengembalian</Link>
              </li>
              <li>
                <Link to="/cookies" className="text-gray-300 hover:text-white transition-colors">Kebijakan Cookie</Link>
              </li>
              <li>
                <Link to="/licenses" className="text-gray-300 hover:text-white transition-colors">Lisensi</Link>
              </li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Kontak</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <Phone className="h-5 w-5 mr-2 mt-0.5 text-gray-300" />
                <span className="text-gray-300">+62 21 1234 5678</span>
              </li>
              <li className="flex items-start">
                <Mail className="h-5 w-5 mr-2 mt-0.5 text-gray-300" />
                <span className="text-gray-300">info@mobilelelang.id</span>
              </li>
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-2 mt-0.5 text-gray-300" />
                <span className="text-gray-300">Jl. Sudirman No. 123, Jakarta Pusat, Indonesia</span>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Newsletter */}
        <div className="border-t border-white/10 pt-8 pb-4">
          <div className="max-w-md mx-auto text-center">
            <h3 className="text-lg font-semibold mb-2">Berlangganan Newsletter</h3>
            <p className="text-gray-300 mb-4">Dapatkan informasi terbaru tentang lelang yang akan datang dan penawaran eksklusif.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Alamat email Anda" 
                className="flex-1 px-4 py-2 rounded-l-md text-gray-900 focus:outline-none" 
              />
              <Button className="rounded-l-none bg-auction-red hover:bg-opacity-90">
                Langganan
              </Button>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-white/10 pt-6 mt-6 text-center text-gray-300 text-sm">
          <p>© 2025 MobileLelang. Hak Cipta Dilindungi.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
