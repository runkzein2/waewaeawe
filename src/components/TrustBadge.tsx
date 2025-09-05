
import { Star, Shield, ShieldCheck, Award, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface TrustBadgeProps {
  className?: string;
}

const TrustBadge = ({ className }: TrustBadgeProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={cn("flex flex-col items-center bg-white rounded-xl shadow-lg p-6 border border-gray-100", className)}
    >
      <div className="mb-3">
        <motion.div 
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ 
            duration: 0.5,
            delay: 0.2
          }}
          className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 to-amber-600 flex items-center justify-center mb-2"
        >
          <Award className="w-14 h-14 text-white" />
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="flex items-center mb-3"
      >
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} className="w-8 h-8 fill-yellow-400 text-yellow-400" />
        ))}
      </motion.div>
      
      <h3 className="text-xl font-bold text-center mb-2">LelangMobil.com</h3>
      <p className="text-gray-500 text-center mb-4">Platform Lelang Mobil Terpercaya</p>
      
      <div className="bg-gradient-to-r from-green-600 to-teal-500 text-white px-4 py-2 rounded-full font-medium flex items-center mb-4">
        <ShieldCheck className="w-5 h-5 mr-2" />
        Resmi & Tersertifikasi
      </div>
      
      <div className="w-full space-y-2">
        <div className="flex items-center text-gray-700">
          <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
          <span className="text-sm">KEMENKOMINFO Terdaftar Resmi</span>
        </div>
        <div className="flex items-center text-gray-700">
          <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
          <span className="text-sm">Anggota Asosiasi E-Commerce Indonesia</span>
        </div>
        <div className="flex items-center text-gray-700">
          <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
          <span className="text-sm">Terjamin &amp; Terlindungi</span>
        </div>
      </div>
      
      <div className="flex justify-center items-center space-x-4 mt-4">
        <img src="/partner-logo1.svg" alt="Partner 1" className="h-8 opacity-70" />
        <img src="/partner-logo2.svg" alt="Partner 2" className="h-8 opacity-70" />
        <img src="/partner-logo3.svg" alt="Partner 3" className="h-8 opacity-70" />
      </div>
    </motion.div>
  );
};

export default TrustBadge;
