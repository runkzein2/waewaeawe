
import { Link } from 'react-router-dom';
import { Vehicle } from '@/types';
import { Clock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CountdownTimer from './CountdownTimer';

interface FeaturedAuctionProps {
  vehicle: Vehicle;
}

const FeaturedAuction = ({ vehicle }: FeaturedAuctionProps) => {
  return (
    <div className="relative h-[500px] md:h-[600px] rounded-xl overflow-hidden group">
      {/* Background Image */}
      <div className="absolute inset-0 bg-black">
        <img
          src={vehicle.mainImage}
          alt={vehicle.title}
          className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700"
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 text-white">
        <div className="mb-4">
          <span className="inline-block bg-auction-red text-white text-sm font-semibold px-3 py-1 rounded-full mb-2">
            Featured Auction
          </span>
          <h2 className="text-2xl md:text-4xl font-bold mb-2">{vehicle.title}</h2>
          <p className="text-gray-200 md:w-3/4 line-clamp-2 mb-4">
            {vehicle.description}
          </p>
          
          {/* Specs */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            <div>
              <p className="text-gray-400 text-sm">Engine</p>
              <p>{vehicle.specifications.engine}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Transmission</p>
              <p>{vehicle.specifications.transmission}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Mileage</p>
              <p>{vehicle.mileage.toLocaleString()} miles</p>
            </div>
          </div>

          {/* Auction Info */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="mb-4 md:mb-0">
              <p className="text-sm text-gray-300">Current Bid</p>
              <p className="text-2xl md:text-3xl font-bold">
                ${vehicle.currentBid ? vehicle.currentBid.toLocaleString() : vehicle.initialPrice.toLocaleString()}
              </p>
            </div>
            
            {vehicle.status === 'active' && (
              <div className="mb-4 md:mb-0 p-3 bg-black/30 rounded-lg">
                <div className="text-sm text-gray-300 mb-1">Auction ends in</div>
                <CountdownTimer 
                  endDate={vehicle.endDate} 
                  className="text-white text-lg" 
                />
              </div>
            )}
            
            <Link to={`/vehicles/${vehicle.id}`}>
              <Button className="bg-auction-red hover:bg-opacity-90 flex items-center">
                <span className="mr-2">View Auction</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedAuction;
