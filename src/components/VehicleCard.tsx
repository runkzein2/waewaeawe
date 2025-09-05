
import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import CountdownTimer from '@/components/CountdownTimer';
import { Vehicle } from '@/types';
import { ShieldCheck, Clock, Star, Calendar, Users } from 'lucide-react';
import { motion } from 'framer-motion';

interface VehicleCardProps {
  vehicle: Vehicle;
}

const VehicleCard = ({ vehicle }: VehicleCardProps) => {
  const {
    id,
    title,
    year,
    brand,
    model,
    images,
    initialPrice,
    currentBid,
    endDate,
    status,
    bids,
    condition,
  } = vehicle;

  const badgeClass = `auction-badge auction-badge-${status}`;
  const badgeText = () => {
    switch (status) {
      case 'active':
        return 'Aktif';
      case 'upcoming':
        return 'Akan Datang';
      case 'ended':
        return 'Berakhir';
      case 'sold':
        return 'Terjual';
      case 'not_sold':
        return 'Tidak Terjual';
      default:
        return 'Aktif';
    }
  };

  const getConditionStars = () => {
    const rating = Math.floor((condition || 0) / 2);
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`h-3.5 w-3.5 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
          />
        ))}
      </div>
    );
  };

  return (
    <Link to={`/vehicles/${id}`}>
      <motion.div 
        whileHover={{ y: -5 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="overflow-hidden shadow-md transition-shadow h-full flex flex-col bg-white border border-gray-100">
          <AspectRatio ratio={16 / 9} className="bg-gray-100 relative">
            {images && images.length > 0 ? (
              <img
                src={images[0]}
                alt={title}
                className="object-cover w-full h-full"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
                <span className="text-gray-400">Tidak ada gambar</span>
              </div>
            )}
            <div className="absolute top-2 left-2">
              <Badge variant="default" className={badgeClass}>
                {badgeText()}
              </Badge>
            </div>
            {status === 'active' && (
              <div className="absolute bottom-2 left-2 right-2 bg-gradient-to-r from-black/80 to-black/60 text-white text-xs p-2 rounded-md backdrop-blur-sm flex items-center">
                <Clock className="h-3 w-3 mr-1" />
                <CountdownTimer endDate={endDate} />
              </div>
            )}
            {/* Price Tag */}
            <div className="absolute top-2 right-2 bg-auction-blue text-white text-xs font-bold px-2 py-1 rounded">
              Rp {(currentBid || initialPrice).toLocaleString('id-ID')}
            </div>
          </AspectRatio>
          
          <CardContent className="py-4 flex-grow">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center">
                <ShieldCheck className="h-3.5 w-3.5 text-green-600 mr-1" />
                <span className="text-xs text-green-700 font-medium">Terverifikasi</span>
              </div>
              {getConditionStars()}
            </div>
            
            <h3 className="font-semibold text-lg line-clamp-2 mb-1">{title}</h3>
            <p className="text-sm text-gray-500 mb-3">{brand} {model} • {year}</p>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500 flex items-center">
                  <Calendar className="h-3 w-3 mr-1" />
                  {new Date(endDate).toLocaleDateString('id-ID', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </span>
                <span className="text-gray-500 flex items-center">
                  <Users className="h-3 w-3 mr-1" />
                  {bids?.length || 0} Penawaran
                </span>
              </div>
              
              {status === 'active' && (
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">Penawaran Saat Ini</span>
                  </div>
                  <div className="text-lg font-bold text-auction-blue mt-1">
                    Rp {(currentBid || initialPrice).toLocaleString('id-ID')}
                  </div>
                </div>
              )}
              
              {status === 'upcoming' && (
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-3">
                  <div className="text-xs text-gray-600">Harga Awal</div>
                  <div className="text-lg font-bold text-auction-blue mt-1">
                    Rp {initialPrice.toLocaleString('id-ID')}
                  </div>
                </div>
              )}
              
              {(status === 'sold' || status === 'ended') && (
                <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-3">
                  <div className="text-xs text-gray-600">Harga Final</div>
                  <div className="text-lg font-bold text-gray-800 mt-1">
                    Rp {(currentBid || initialPrice).toLocaleString('id-ID')}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
          
          <CardFooter className="pt-0 pb-4">
            <div className="w-full rounded-md bg-gradient-to-r from-auction-blue to-auction-light-blue text-white py-2 text-center text-sm hover:bg-opacity-90 transition-colors">
              {status === 'active' && "Lihat & Tawar"}
              {status === 'upcoming' && "Lihat Detail"}
              {status === 'ended' && "Lelang Berakhir"}
              {status === 'sold' && "Terjual"}
              {status === 'not_sold' && "Tidak Terjual"}
            </div>
          </CardFooter>
        </Card>
      </motion.div>
    </Link>
  );
};

export default VehicleCard;
