
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import VehicleCard from '@/components/VehicleCard';
import SearchBar from '@/components/SearchBar';
import { getActiveVehicles, searchVehicles, filterVehicles } from '@/data/vehicles';
import { Vehicle, VehicleStatus } from '@/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { ChevronDown, Filter, X } from 'lucide-react';

const Vehicles = () => {
  const [searchParams] = useSearchParams();
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [filteredVehicles, setFilteredVehicles] = useState<Vehicle[]>([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  // Filter states
  const [statusFilters, setStatusFilters] = useState<VehicleStatus[]>(['active']);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 300000]);
  const [selectedMake, setSelectedMake] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('endDate');

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'CarAuction - Browse Vehicles';
    
    // Get initial vehicles
    const searchQuery = searchParams.get('search');
    const endingSoon = searchParams.get('ending') === 'soon';
    
    let initialVehicles: Vehicle[];
    
    if (searchQuery) {
      initialVehicles = searchVehicles(searchQuery);
    } else if (endingSoon) {
      initialVehicles = getActiveVehicles().filter(v => {
        const now = new Date();
        const in24Hours = new Date(now);
        in24Hours.setHours(now.getHours() + 24);
        return v.endDate <= in24Hours;
      });
    } else {
      initialVehicles = getActiveVehicles();
    }
    
    setVehicles(initialVehicles);
    setFilteredVehicles(initialVehicles);
  }, [searchParams]);

  useEffect(() => {
    // Apply filters
    let filtered = vehicles;
    
    // Filter by status
    if (statusFilters.length > 0) {
      filtered = filtered.filter(v => statusFilters.includes(v.status));
    }
    
    // Filter by price range
    filtered = filtered.filter(v => {
      const price = v.currentBid || v.initialPrice;
      return price >= priceRange[0] && price <= priceRange[1];
    });
    
    // Filter by make
    if (selectedMake) {
      filtered = filtered.filter(v => v.brand === selectedMake);
    }
    
    // Apply sorting
    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'priceLow':
          return (a.currentBid || a.initialPrice) - (b.currentBid || b.initialPrice);
        case 'priceHigh':
          return (b.currentBid || b.initialPrice) - (a.currentBid || a.initialPrice);
        case 'endDate':
          return a.endDate.getTime() - b.endDate.getTime();
        case 'newest':
          return b.createdAt.getTime() - a.createdAt.getTime();
        default:
          return 0;
      }
    });
    
    setFilteredVehicles(filtered);
  }, [vehicles, statusFilters, priceRange, selectedMake, sortBy]);

  // Get unique brands for filter
  const brands = [...new Set(vehicles.map(v => v.brand))];

  const clearFilters = () => {
    setStatusFilters(['active']);
    setPriceRange([0, 300000]);
    setSelectedMake('');
    setSortBy('endDate');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Page Header */}
        <section className="bg-auction-blue py-8">
          <div className="container mx-auto px-4">
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-4">Browse Auctions</h1>
            <SearchBar className="max-w-3xl" />
          </div>
        </section>
        
        {/* Filters and Results */}
        <section className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Mobile Filter Toggle */}
            <div className="lg:hidden">
              <Button 
                variant="outline" 
                className="w-full flex justify-between items-center"
                onClick={() => setIsFilterOpen(!isFilterOpen)}
              >
                <span className="flex items-center">
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                </span>
                <ChevronDown className={`h-4 w-4 transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} />
              </Button>
            </div>
            
            {/* Filters Sidebar */}
            <div className={`${isFilterOpen ? 'block' : 'hidden'} lg:block lg:w-64 space-y-6`}>
              <div className="bg-white p-4 rounded-lg border">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-semibold">Filters</h2>
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    <X className="h-4 w-4 mr-1" /> Clear
                  </Button>
                </div>
                
                {/* Status Filter */}
                <div className="mb-4">
                  <h3 className="text-sm font-medium mb-2">Status</h3>
                  <div className="space-y-2">
                    {(['active', 'upcoming', 'ended', 'sold', 'not_sold'] as VehicleStatus[]).map((status) => (
                      <div key={status} className="flex items-center">
                        <Checkbox 
                          id={`status-${status}`}
                          checked={statusFilters.includes(status)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setStatusFilters([...statusFilters, status]);
                            } else {
                              setStatusFilters(statusFilters.filter(s => s !== status));
                            }
                          }}
                        />
                        <Label htmlFor={`status-${status}`} className="ml-2 capitalize">
                          {status.replace('_', ' ')}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Price Range Filter */}
                <div className="mb-4">
                  <h3 className="text-sm font-medium mb-2">Price Range</h3>
                  <div className="px-2">
                    <Slider 
                      defaultValue={[0, 300000]} 
                      min={0} 
                      max={300000} 
                      step={10000}
                      value={priceRange}
                      onValueChange={(value) => setPriceRange(value as [number, number])}
                    />
                    <div className="flex justify-between mt-2 text-sm text-gray-600">
                      <span>${priceRange[0].toLocaleString()}</span>
                      <span>${priceRange[1].toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                
                {/* Make Filter */}
                <div className="mb-4">
                  <h3 className="text-sm font-medium mb-2">Make</h3>
                  <Select value={selectedMake} onValueChange={setSelectedMake}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select make" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Makes</SelectItem>
                      {brands.map((brand) => (
                        <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            
            {/* Results */}
            <div className="flex-1">
              {/* Sort and Count */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                <p className="text-gray-600 mb-2 sm:mb-0">
                  Showing <span className="font-semibold">{filteredVehicles.length}</span> results
                </p>
                <div className="flex items-center">
                  <span className="mr-2 text-sm text-gray-600">Sort by:</span>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="endDate">Ending Soon</SelectItem>
                      <SelectItem value="priceLow">Price (Low to High)</SelectItem>
                      <SelectItem value="priceHigh">Price (High to Low)</SelectItem>
                      <SelectItem value="newest">Newest Listings</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              {/* Vehicle Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredVehicles.length > 0 ? (
                  filteredVehicles.map((vehicle) => (
                    <VehicleCard key={vehicle.id} vehicle={vehicle} />
                  ))
                ) : (
                  <div className="col-span-full text-center py-10">
                    <h3 className="text-lg font-semibold mb-2">No vehicles found</h3>
                    <p className="text-gray-600">Try adjusting your filters or search criteria</p>
                    <Button 
                      variant="outline" 
                      className="mt-4"
                      onClick={clearFilters}
                    >
                      Clear Filters
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Vehicles;
