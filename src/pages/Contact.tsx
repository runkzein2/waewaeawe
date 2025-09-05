
import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';
import { Phone, Mail, MapPin, MessageSquare, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from '@/components/ui/sonner';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import TrustBadge from '@/components/TrustBadge';

const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast: uiToast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate an API request
    setTimeout(() => {
      // This would be replaced with an actual API call in production
      uiToast({
        title: "Pesan Terkirim!",
        description: "Tim kami akan menghubungi Anda segera.",
        variant: "default", // Changed from "success" to "default"
      });
      
      // Also show a toast notification with sonner
      toast.success("Pesan Terkirim!", {
        description: "Tim kami akan menghubungi Anda segera.",
      });
      
      setFormState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
      setIsSubmitting(false);
    }, 1500);
  };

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
              Hubungi Kami
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto"
            >
              Tim dukungan pelanggan kami siap membantu Anda dengan segala pertanyaan atau bantuan yang Anda perlukan
            </motion.p>
          </div>
        </section>

        {/* Contact Information */}
        <section className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <motion.div 
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-6 rounded-xl shadow-md border border-gray-100 text-center"
            >
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-6 w-6 text-auction-blue" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Telepon</h3>
              <p className="text-gray-600 mb-2">Senin - Jumat: 08.00 - 17.00 WIB</p>
              <a href="tel:+6221123456789" className="text-auction-blue font-semibold">+62 21 1234 5678</a>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-6 rounded-xl shadow-md border border-gray-100 text-center"
            >
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Email</h3>
              <p className="text-gray-600 mb-2">Respon dalam 24 jam kerja</p>
              <a href="mailto:info@lelangmobil.com" className="text-auction-blue font-semibold">info@lelangmobil.com</a>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-6 rounded-xl shadow-md border border-gray-100 text-center"
            >
              <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-6 w-6 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Alamat</h3>
              <p className="text-gray-600 mb-2">Kantor Pusat</p>
              <address className="not-italic">
                Jl. Sudirman No. 123, Menara LelangMobil<br />
                Jakarta Pusat, 10220
              </address>
            </motion.div>
          </div>
          
          {/* Contact Form */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-2 order-2 lg:order-1">
              <div className="bg-gradient-to-br from-auction-blue to-auction-light-blue text-white p-8 rounded-xl">
                <h3 className="text-xl font-semibold mb-6 flex items-center">
                  <MessageSquare className="h-5 w-5 mr-2" />
                  Pertanyaan Umum
                </h3>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="font-medium mb-2">Bagaimana cara mendaftar?</h4>
                    <p className="text-white/80 text-sm">
                      Klik "Daftar" di bagian atas halaman dan ikuti petunjuk untuk membuat akun baru.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Bagaimana cara menawar?</h4>
                    <p className="text-white/80 text-sm">
                      Setelah mendaftar dan melakukan top up saldo, Anda dapat menawar pada lelang yang sedang aktif.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Apakah mobil dijamin kualitasnya?</h4>
                    <p className="text-white/80 text-sm">
                      Ya, setiap mobil telah melalui inspeksi menyeluruh oleh tim ahli kami sebelum dilelang.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Bagaimana cara melakukan top up saldo?</h4>
                    <p className="text-white/80 text-sm">
                      Klik ikon saldo di header dan pilih nominal yang ingin Anda top up, lalu ikuti instruksi pembayaran.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <TrustBadge />
              </div>
            </div>
            
            <div className="lg:col-span-3 order-1 lg:order-2">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white p-8 rounded-xl shadow-lg border border-gray-100"
              >
                <h2 className="text-2xl font-bold text-auction-blue mb-6">Kirim Pesan</h2>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nama Lengkap</Label>
                      <Input 
                        id="name"
                        name="name"
                        value={formState.name}
                        onChange={handleInputChange}
                        placeholder="Masukkan nama lengkap Anda"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input 
                        id="email"
                        name="email"
                        type="email"
                        value={formState.email}
                        onChange={handleInputChange}
                        placeholder="Masukkan email Anda"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Nomor Telepon</Label>
                      <Input 
                        id="phone"
                        name="phone"
                        value={formState.phone}
                        onChange={handleInputChange}
                        placeholder="Masukkan nomor telepon"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subjek</Label>
                      <Input 
                        id="subject"
                        name="subject"
                        value={formState.subject}
                        onChange={handleInputChange}
                        placeholder="Topik pesan Anda"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message">Pesan</Label>
                    <Textarea 
                      id="message"
                      name="message"
                      value={formState.message}
                      onChange={handleInputChange}
                      placeholder="Tulis pesan Anda di sini..."
                      rows={5}
                      required
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-auction-blue hover:bg-opacity-90"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="mr-2">Mengirim...</span>
                        <span className="animate-spin">⟳</span>
                      </>
                    ) : (
                      <>
                        <span>Kirim Pesan</span>
                        <Send className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>
        
        {/* Map Section */}
        <section className="container mx-auto px-4 py-12">
          <div className="bg-white rounded-xl overflow-hidden shadow-md border border-gray-100">
            <div className="p-4 bg-gray-50 border-b border-gray-100">
              <h3 className="font-semibold">Lokasi Kantor Pusat LelangMobil.com</h3>
            </div>
            <AspectRatio ratio={16/9} className="relative">
              <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
                <p className="text-gray-500">Peta akan ditampilkan di sini (Google Maps)</p>
                {/* In a real implementation, this would be replaced with an actual Google Maps embed */}
              </div>
            </AspectRatio>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
