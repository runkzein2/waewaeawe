
import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { vehicles } from '@/data/vehicles';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import {
  Car,
  Users,
  LineChart,
  Settings,
  Clock,
  Award,
  AlertTriangle,
  Plus
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const { toast } = useToast();
  
  const showFeatureNotImplemented = () => {
    toast({
      title: "Feature Not Implemented",
      description: "This feature is not available in the demo version.",
      variant: "default"
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-gray-600">Manage auctions, users, and monitor platform performance.</p>
          </div>
          
          <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab} className="space-y-4">
            <TabsList className="grid grid-cols-2 md:grid-cols-5 gap-2">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <LineChart className="h-4 w-4" /> Overview
              </TabsTrigger>
              <TabsTrigger value="auctions" className="flex items-center gap-2">
                <Car className="h-4 w-4" /> Auctions
              </TabsTrigger>
              <TabsTrigger value="users" className="flex items-center gap-2">
                <Users className="h-4 w-4" /> Users
              </TabsTrigger>
              <TabsTrigger value="reports" className="flex items-center gap-2">
                <Award className="h-4 w-4" /> Reports
              </TabsTrigger>
              <TabsTrigger value="settings" className="flex items-center gap-2">
                <Settings className="h-4 w-4" /> Settings
              </TabsTrigger>
            </TabsList>
            
            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="p-6 flex flex-col">
                  <h3 className="font-medium text-gray-500 mb-1">Total Auctions</h3>
                  <p className="text-3xl font-bold">{vehicles.length}</p>
                  <div className="text-sm text-green-600 mt-2">+12% from last month</div>
                </Card>
                
                <Card className="p-6 flex flex-col">
                  <h3 className="font-medium text-gray-500 mb-1">Active Auctions</h3>
                  <p className="text-3xl font-bold">{vehicles.filter(v => v.status === 'active').length}</p>
                  <div className="text-sm text-green-600 mt-2">+5% from last month</div>
                </Card>
                
                <Card className="p-6 flex flex-col">
                  <h3 className="font-medium text-gray-500 mb-1">Registered Users</h3>
                  <p className="text-3xl font-bold">2,458</p>
                  <div className="text-sm text-green-600 mt-2">+18% from last month</div>
                </Card>
                
                <Card className="p-6 flex flex-col">
                  <h3 className="font-medium text-gray-500 mb-1">Total Revenue</h3>
                  <p className="text-3xl font-bold">$125,450</p>
                  <div className="text-sm text-green-600 mt-2">+8% from last month</div>
                </Card>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-semibold text-lg">Recent Activity</h3>
                    <Button variant="ghost" size="sm" onClick={showFeatureNotImplemented}>View All</Button>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="bg-blue-100 p-2 rounded-full mr-3">
                        <Clock className="h-5 w-5 text-auction-blue" />
                      </div>
                      <div>
                        <p className="font-medium">New bid placed</p>
                        <p className="text-sm text-gray-600">User #12456 bid $132,500 on Mercedes-Benz AMG GT R</p>
                        <p className="text-xs text-gray-400">2 hours ago</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="bg-green-100 p-2 rounded-full mr-3">
                        <Car className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium">New vehicle listed</p>
                        <p className="text-sm text-gray-600">2021 Tesla Model S Plaid added by User #34521</p>
                        <p className="text-xs text-gray-400">5 hours ago</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="bg-yellow-100 p-2 rounded-full mr-3">
                        <AlertTriangle className="h-5 w-5 text-yellow-600" />
                      </div>
                      <div>
                        <p className="font-medium">Auction ended without sale</p>
                        <p className="text-sm text-gray-600">2018 Audi R8 V10 Plus - reserve not met</p>
                        <p className="text-xs text-gray-400">8 hours ago</p>
                      </div>
                    </div>
                  </div>
                </Card>
                
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-semibold text-lg">Popular Brands</h3>
                    <Button variant="ghost" size="sm" onClick={showFeatureNotImplemented}>View Report</Button>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>Mercedes-Benz</span>
                      <div className="w-2/3 bg-gray-200 rounded-full h-2.5">
                        <div className="bg-auction-blue h-2.5 rounded-full" style={{ width: '85%' }}></div>
                      </div>
                      <span className="font-medium">85%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Porsche</span>
                      <div className="w-2/3 bg-gray-200 rounded-full h-2.5">
                        <div className="bg-auction-blue h-2.5 rounded-full" style={{ width: '72%' }}></div>
                      </div>
                      <span className="font-medium">72%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>BMW</span>
                      <div className="w-2/3 bg-gray-200 rounded-full h-2.5">
                        <div className="bg-auction-blue h-2.5 rounded-full" style={{ width: '65%' }}></div>
                      </div>
                      <span className="font-medium">65%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Audi</span>
                      <div className="w-2/3 bg-gray-200 rounded-full h-2.5">
                        <div className="bg-auction-blue h-2.5 rounded-full" style={{ width: '58%' }}></div>
                      </div>
                      <span className="font-medium">58%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Ford</span>
                      <div className="w-2/3 bg-gray-200 rounded-full h-2.5">
                        <div className="bg-auction-blue h-2.5 rounded-full" style={{ width: '42%' }}></div>
                      </div>
                      <span className="font-medium">42%</span>
                    </div>
                  </div>
                </Card>
              </div>
            </TabsContent>
            
            {/* Auctions Tab */}
            <TabsContent value="auctions">
              <Card className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold">Manage Auctions</h2>
                  <Button onClick={showFeatureNotImplemented} className="bg-auction-blue hover:bg-opacity-90">
                    <Plus className="h-4 w-4 mr-1" /> Add New Auction
                  </Button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[800px] table-auto">
                    <thead>
                      <tr className="bg-gray-50 border-b">
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vehicle</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Current Bid</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">End Date</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {vehicles.map((vehicle) => (
                        <tr key={vehicle.id} className="border-b hover:bg-gray-50">
                          <td className="px-4 py-3 text-sm">{vehicle.id}</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center">
                              <img src={vehicle.mainImage} alt={vehicle.title} className="w-10 h-10 rounded object-cover mr-2" />
                              <div>
                                <p className="font-medium">{vehicle.title}</p>
                                <p className="text-xs text-gray-500">{vehicle.brand} {vehicle.model}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                              vehicle.status === 'active' ? 'bg-green-100 text-green-800' :
                              vehicle.status === 'upcoming' ? 'bg-blue-100 text-blue-800' :
                              vehicle.status === 'ended' ? 'bg-gray-100 text-gray-800' :
                              vehicle.status === 'sold' ? 'bg-red-100 text-red-800' :
                              'bg-orange-100 text-orange-800'
                            }`}>
                              {vehicle.status.replace('_', ' ')}
                            </span>
                          </td>
                          <td className="px-4 py-3">${(vehicle.currentBid || vehicle.initialPrice).toLocaleString()}</td>
                          <td className="px-4 py-3">{vehicle.endDate.toLocaleDateString()}</td>
                          <td className="px-4 py-3">
                            <Button variant="ghost" size="sm" onClick={showFeatureNotImplemented}>Edit</Button>
                            <Button variant="ghost" size="sm" className="text-red-600" onClick={showFeatureNotImplemented}>Delete</Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </TabsContent>
            
            {/* Additional tabs would be implemented similarly */}
            <TabsContent value="users">
              <Card className="p-6 text-center">
                <h3 className="text-lg font-medium mb-2">User Management</h3>
                <p className="text-gray-600 mb-4">This feature is not available in the demo version.</p>
                <Button onClick={showFeatureNotImplemented}>Explore Feature</Button>
              </Card>
            </TabsContent>
            
            <TabsContent value="reports">
              <Card className="p-6 text-center">
                <h3 className="text-lg font-medium mb-2">Reports & Analytics</h3>
                <p className="text-gray-600 mb-4">This feature is not available in the demo version.</p>
                <Button onClick={showFeatureNotImplemented}>Explore Feature</Button>
              </Card>
            </TabsContent>
            
            <TabsContent value="settings">
              <Card className="p-6 text-center">
                <h3 className="text-lg font-medium mb-2">Platform Settings</h3>
                <p className="text-gray-600 mb-4">This feature is not available in the demo version.</p>
                <Button onClick={showFeatureNotImplemented}>Explore Feature</Button>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default AdminDashboard;
