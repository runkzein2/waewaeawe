
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getVehicleById } from '@/data/vehicles';
import { Vehicle } from '@/types';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import CountdownTimer from '@/components/CountdownTimer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Clock, Users, Calendar, Car, ArrowLeft, Star, Info, AlertCircle, CheckCircle } from 'lucide-react';

const VehicleDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState<string>('');
  const [bidAmount, setBidAmount] = useState<string>('');
  const [bidConfirm, setBidConfirm] = useState(false);
  
  const { toast } = useToast();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    if (id) {
      const foundVehicle = getVehicleById(id);
      if (foundVehicle) {
        setVehicle(foundVehicle);
        setActiveImage(foundVehicle.mainImage);
        document.title = `CarAuction - ${foundVehicle.title}`;
      }
    }
    setLoading(false);
  }, [id]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-500 hover:bg-green-600">Active Auction</Badge>;
      case 'upcoming':
        return <Badge className="bg-blue-500 hover:bg-blue-600">Upcoming Auction</Badge>;
      case 'ended':
        return <Badge className="bg-gray-500 hover:bg-gray-600">Auction Ended</Badge>;
      case 'sold':
        return <Badge className="bg-auction-red hover:bg-red-600">Sold</Badge>;
      case 'not_sold':
        return <Badge className="bg-orange-500 hover:bg-orange-600">Reserve Not Met</Badge>;
      default:
        return null;
    }
  };

  const calculateMinBid = () => {
    if (!vehicle) return 0;
    return vehicle.currentBid 
      ? vehicle.currentBid + 500 
      : vehicle.initialPrice;
  };

  const handleBidSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const bidValue = parseInt(bidAmount);
    const minBid = calculateMinBid();
    
    if (isNaN(bidValue) || bidValue < minBid) {
      toast({
        title: "Invalid bid amount",
        description: `Your bid must be at least $${minBid.toLocaleString()}`,
        variant: "destructive"
      });
      return;
    }
    
    // Show confirmation
    if (!bidConfirm) {
      setBidConfirm(true);
      return;
    }
    
    // Submit bid (this would normally go to a server)
    toast({
      title: "Bid placed successfully!",
      description: `You have placed a bid of $${bidValue.toLocaleString()} on ${vehicle?.title}`,
    });
    
    // Update local state for demo purposes
    if (vehicle) {
      setVehicle({
        ...vehicle,
        currentBid: bidValue,
        bidCount: vehicle.bidCount + 1,
        highestBidderId: 'currentUser' // In a real app, this would be the actual user ID
      });
    }
    
    setBidConfirm(false);
    setBidAmount('');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="animate-pulse text-lg">Loading vehicle details...</div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-12">
          <div className="text-center">
            <AlertCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-2">Vehicle Not Found</h1>
            <p className="text-gray-600 mb-6">
              The vehicle you are looking for cannot be found or has been removed.
            </p>
            <Link to="/vehicles">
              <Button className="bg-auction-blue hover:bg-opacity-90">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Browse Other Vehicles
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Back Button */}
        <div className="container mx-auto px-4 py-4">
          <Link to="/vehicles" className="inline-flex items-center text-auction-blue hover:text-auction-light-blue">
            <ArrowLeft className="h-4 w-4 mr-1" /> 
            Back to listings
          </Link>
        </div>
        
        {/* Vehicle Header */}
        <section className="container mx-auto px-4 pb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                {getStatusBadge(vehicle.status)}
                <span className="text-sm text-gray-500">ID: {vehicle.id}</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold">{vehicle.title}</h1>
              <p className="text-lg text-gray-600">
                {vehicle.year} • {vehicle.mileage.toLocaleString()} miles • Condition: {vehicle.condition}/10
              </p>
            </div>
            {vehicle.status === 'active' && (
              <div className="mt-4 md:mt-0 p-3 bg-gray-100 rounded-lg flex items-center">
                <Clock className="h-5 w-5 text-auction-blue mr-2" />
                <div>
                  <p className="text-sm text-gray-600">Auction ends in</p>
                  <CountdownTimer 
                    endDate={vehicle.endDate} 
                    className="text-lg font-medium" 
                  />
                </div>
              </div>
            )}
          </div>
        </section>
        
        {/* Main Content Area */}
        <section className="container mx-auto px-4 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Image Gallery and Description */}
            <div className="lg:col-span-2">
              {/* Image Gallery */}
              <div className="bg-white rounded-lg overflow-hidden shadow-sm mb-8">
                <div className="aspect-video bg-gray-100">
                  <img
                    src={activeImage}
                    alt={vehicle.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3 overflow-x-auto">
                  <div className="flex space-x-2">
                    {vehicle.images.map((image, index) => (
                      <button
                        key={index}
                        className={`w-20 h-14 rounded overflow-hidden flex-shrink-0 border-2 transition-all ${
                          activeImage === image ? 'border-auction-blue' : 'border-transparent'
                        }`}
                        onClick={() => setActiveImage(image)}
                      >
                        <img src={image} alt={`${vehicle.title} - image ${index + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Tabs for Details/Specs */}
              <Tabs defaultValue="description" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="description">Description</TabsTrigger>
                  <TabsTrigger value="specifications">Specifications</TabsTrigger>
                  <TabsTrigger value="auction-info">Auction Info</TabsTrigger>
                </TabsList>
                
                {/* Description Tab */}
                <TabsContent value="description" className="border rounded-md p-4 mt-2">
                  <h3 className="font-semibold text-lg mb-3">About This Vehicle</h3>
                  <p className="text-gray-700 whitespace-pre-line">{vehicle.description}</p>
                </TabsContent>
                
                {/* Specifications Tab */}
                <TabsContent value="specifications" className="border rounded-md p-4 mt-2">
                  <h3 className="font-semibold text-lg mb-3">Vehicle Specifications</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border-b pb-2">
                      <p className="text-sm text-gray-500">Engine</p>
                      <p className="font-medium">{vehicle.specifications.engine}</p>
                    </div>
                    <div className="border-b pb-2">
                      <p className="text-sm text-gray-500">Transmission</p>
                      <p className="font-medium">{vehicle.specifications.transmission}</p>
                    </div>
                    <div className="border-b pb-2">
                      <p className="text-sm text-gray-500">Drivetrain</p>
                      <p className="font-medium">{vehicle.specifications.drivetrain}</p>
                    </div>
                    <div className="border-b pb-2">
                      <p className="text-sm text-gray-500">Exterior Color</p>
                      <p className="font-medium">{vehicle.specifications.exteriorColor}</p>
                    </div>
                    <div className="border-b pb-2">
                      <p className="text-sm text-gray-500">Interior Color</p>
                      <p className="font-medium">{vehicle.specifications.interiorColor}</p>
                    </div>
                    <div className="border-b pb-2">
                      <p className="text-sm text-gray-500">Fuel Type</p>
                      <p className="font-medium">{vehicle.specifications.fuelType}</p>
                    </div>
                    <div className="border-b pb-2">
                      <p className="text-sm text-gray-500">Year</p>
                      <p className="font-medium">{vehicle.year}</p>
                    </div>
                    <div className="border-b pb-2">
                      <p className="text-sm text-gray-500">Mileage</p>
                      <p className="font-medium">{vehicle.mileage.toLocaleString()} miles</p>
                    </div>
                    <div className="border-b pb-2 col-span-2">
                      <p className="text-sm text-gray-500">Condition Rating</p>
                      <div className="flex items-center">
                        <div className="flex mr-2">
                          {[...Array(10)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < vehicle.condition
                                  ? 'text-yellow-400 fill-yellow-400'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="font-medium">{vehicle.condition}/10</span>
                      </div>
                    </div>
                  </div>
                </TabsContent>
                
                {/* Auction Info Tab */}
                <TabsContent value="auction-info" className="border rounded-md p-4 mt-2">
                  <h3 className="font-semibold text-lg mb-3">Auction Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border-b pb-2">
                      <p className="text-sm text-gray-500">Status</p>
                      <p className="font-medium capitalize">{vehicle.status.replace('_', ' ')}</p>
                    </div>
                    <div className="border-b pb-2">
                      <p className="text-sm text-gray-500">Auction Start</p>
                      <p className="font-medium">{vehicle.startDate.toLocaleString()}</p>
                    </div>
                    <div className="border-b pb-2">
                      <p className="text-sm text-gray-500">Auction End</p>
                      <p className="font-medium">{vehicle.endDate.toLocaleString()}</p>
                    </div>
                    <div className="border-b pb-2">
                      <p className="text-sm text-gray-500">Initial Price</p>
                      <p className="font-medium">${vehicle.initialPrice.toLocaleString()}</p>
                    </div>
                    <div className="border-b pb-2">
                      <p className="text-sm text-gray-500">Current Bid</p>
                      <p className="font-medium">
                        {vehicle.currentBid 
                          ? `$${vehicle.currentBid.toLocaleString()}` 
                          : 'No bids yet'}
                      </p>
                    </div>
                    <div className="border-b pb-2">
                      <p className="text-sm text-gray-500">Total Bids</p>
                      <p className="font-medium">{vehicle.bidCount}</p>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
            
            {/* Bidding Card */}
            <div className="lg:col-span-1">
              <Card>
                <CardContent className="p-6">
                  {vehicle.status === 'active' && (
                    <div className="space-y-4">
                      <div className="flex justify-between items-end">
                        <div>
                          <p className="text-sm text-gray-500">Current Bid</p>
                          <p className="text-3xl font-bold text-auction-blue">
                            ${(vehicle.currentBid || vehicle.initialPrice).toLocaleString()}
                          </p>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Users className="h-4 w-4 mr-1" />
                          <span>{vehicle.bidCount} {vehicle.bidCount === 1 ? 'bid' : 'bids'}</span>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 p-3 rounded-md flex items-center">
                        <Clock className="h-5 w-5 text-auction-blue mr-2" />
                        <div>
                          <p className="text-sm text-gray-600">Auction ends in</p>
                          <CountdownTimer 
                            endDate={vehicle.endDate} 
                            className="font-medium" 
                          />
                        </div>
                      </div>
                      
                      <div className="pt-2">
                        <p className="text-sm text-gray-600 mb-1">
                          Minimum bid: ${calculateMinBid().toLocaleString()}
                        </p>
                        <form onSubmit={handleBidSubmit}>
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-gray-500 font-medium">$</span>
                            <div className="relative flex-1">
                              <Input
                                type="number"
                                placeholder={`${calculateMinBid()}`}
                                min={calculateMinBid()}
                                step="100"
                                value={bidAmount}
                                onChange={(e) => setBidAmount(e.target.value)}
                                className="pl-2"
                                required
                              />
                            </div>
                          </div>
                          
                          {bidConfirm ? (
                            <div className="mb-3 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
                              <div className="flex items-start">
                                <Info className="h-5 w-5 text-yellow-500 mr-2 mt-0.5 flex-shrink-0" />
                                <div>
                                  <p className="font-medium">Confirm your bid of ${parseInt(bidAmount).toLocaleString()}</p>
                                  <p className="text-sm text-gray-600">This action cannot be undone.</p>
                                </div>
                              </div>
                            </div>
                          ) : null}
                          
                          <Button 
                            type="submit" 
                            className="w-full bg-auction-red hover:bg-opacity-90 text-white"
                          >
                            {bidConfirm ? 'Confirm Bid' : 'Place Bid'}
                          </Button>
                          
                          {bidConfirm && (
                            <Button
                              type="button"
                              variant="outline"
                              className="w-full mt-2"
                              onClick={() => setBidConfirm(false)}
                            >
                              Cancel
                            </Button>
                          )}
                        </form>
                        
                        <div className="mt-4 text-sm text-gray-500 space-y-2">
                          <p className="flex items-center">
                            <Info className="h-4 w-4 mr-1 inline" />
                            Bids are binding and cannot be retracted.
                          </p>
                          <p className="flex items-start">
                            <Info className="h-4 w-4 mr-1 mt-0.5 inline" />
                            This vehicle has a reserve price that must be met for the sale to complete.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {vehicle.status === 'upcoming' && (
                    <div className="space-y-4 text-center">
                      <Calendar className="h-12 w-12 mx-auto text-auction-blue mb-2" />
                      <h3 className="font-semibold text-lg">Auction Starts Soon</h3>
                      <p className="text-gray-600">
                        This auction will begin on {vehicle.startDate.toLocaleDateString()} at {vehicle.startDate.toLocaleTimeString()}.
                      </p>
                      <div className="bg-gray-50 p-3 rounded-md">
                        <p className="text-sm text-gray-600">Starting bid</p>
                        <p className="text-2xl font-bold text-auction-blue">
                          ${vehicle.initialPrice.toLocaleString()}
                        </p>
                      </div>
                      <Button 
                        className="w-full bg-auction-blue hover:bg-opacity-90"
                        onClick={() => {
                          toast({
                            title: "Reminder Set",
                            description: "We'll notify you when this auction starts",
                          });
                        }}
                      >
                        Remind Me
                      </Button>
                    </div>
                  )}
                  
                  {vehicle.status === 'ended' && (
                    <div className="space-y-4 text-center">
                      <Clock className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                      <h3 className="font-semibold text-lg">Auction Ended</h3>
                      <p className="text-gray-600">
                        This auction ended on {vehicle.endDate.toLocaleDateString()} at {vehicle.endDate.toLocaleTimeString()}.
                      </p>
                      <div className="bg-gray-50 p-3 rounded-md">
                        <p className="text-sm text-gray-600">Final bid</p>
                        <p className="text-2xl font-bold text-auction-blue">
                          ${(vehicle.currentBid || vehicle.initialPrice).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  )}
                  
                  {vehicle.status === 'sold' && (
                    <div className="space-y-4 text-center">
                      <CheckCircle className="h-12 w-12 mx-auto text-green-500 mb-2" />
                      <h3 className="font-semibold text-lg">Vehicle Sold</h3>
                      <p className="text-gray-600">
                        This auction has concluded and the vehicle has been sold.
                      </p>
                      <div className="bg-gray-50 p-3 rounded-md">
                        <p className="text-sm text-gray-600">Sold for</p>
                        <p className="text-2xl font-bold text-auction-blue">
                          ${(vehicle.currentBid || vehicle.initialPrice).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  )}
                  
                  {vehicle.status === 'not_sold' && (
                    <div className="space-y-4 text-center">
                      <AlertCircle className="h-12 w-12 mx-auto text-orange-500 mb-2" />
                      <h3 className="font-semibold text-lg">Reserve Not Met</h3>
                      <p className="text-gray-600">
                        This auction has concluded but the reserve price was not met.
                      </p>
                      <div className="bg-gray-50 p-3 rounded-md">
                        <p className="text-sm text-gray-600">Highest bid</p>
                        <p className="text-2xl font-bold text-auction-blue">
                          ${(vehicle.currentBid || vehicle.initialPrice).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  )}
                  
                  {/* Contact Seller CTA */}
                  <div className="mt-6 pt-4 border-t">
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => {
                        toast({
                          title: "Message Sent",
                          description: "The seller has been notified of your inquiry.",
                        });
                      }}
                    >
                      Contact Seller
                    </Button>
                  </div>
                  
                  {/* Vehicle Quick Info */}
                  <div className="mt-6 pt-4 border-t">
                    <h4 className="font-medium mb-3">Vehicle Quick Info</h4>
                    <div className="space-y-2">
                      <div className="flex items-center text-sm">
                        <Car className="h-4 w-4 text-gray-500 mr-2" />
                        <span>
                          <span className="text-gray-500">Make/Model:</span> {vehicle.brand} {vehicle.model}
                        </span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Calendar className="h-4 w-4 text-gray-500 mr-2" />
                        <span>
                          <span className="text-gray-500">Year:</span> {vehicle.year}
                        </span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Star className="h-4 w-4 text-gray-500 mr-2" />
                        <span>
                          <span className="text-gray-500">Condition:</span> {vehicle.condition}/10
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default VehicleDetail;
