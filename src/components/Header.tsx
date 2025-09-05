
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ShieldCheck, Bell, User, LogOut, DollarSign, Settings } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import TopUpModal from './TopUpModal';

const Header = () => {
  const { user, isAuthenticated, logout, requestTopUp } = useAuth();
  const [isTopUpModalOpen, setIsTopUpModalOpen] = useState(false);

  const handleTopUp = (amount: number) => {
    requestTopUp(amount);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-auction-red p-1 rounded">
                <ShieldCheck className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-auction-blue">MobileLelang</span>
            </Link>
            <div className="hidden md:flex items-center gap-1 bg-green-50 text-green-700 px-2 py-0.5 rounded-full text-xs font-medium">
              <ShieldCheck className="h-3 w-3" />
              Terpercaya
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-700 hover:text-auction-blue font-medium">
              Beranda
            </Link>
            <Link to="/vehicles" className="text-gray-700 hover:text-auction-blue font-medium">
              Lelang
            </Link>
            <Link to="/how-it-works" className="text-gray-700 hover:text-auction-blue font-medium">
              Cara Kerja
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-auction-blue font-medium">
              Tentang Kami
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-auction-blue font-medium">
              Kontak
            </Link>
          </nav>
          
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <div className="hidden md:block">
                  <Button 
                    variant="outline" 
                    className="border-green-600 text-green-700 hover:bg-green-50" 
                    onClick={() => setIsTopUpModalOpen(true)}
                  >
                    <DollarSign className="h-4 w-4 mr-2" />
                    <span>Rp {user?.balance?.toLocaleString('id-ID')}</span>
                  </Button>
                </div>
                
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="rounded-full">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="/placeholder.svg" />
                        <AvatarFallback>
                          {user?.name.charAt(0).toUpperCase() || 'U'}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Akun Saya</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link to="/profile" className="flex items-center cursor-pointer">
                        <User className="mr-2 h-4 w-4" />
                        <span>Profil</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setIsTopUpModalOpen(true)} className="md:hidden flex items-center cursor-pointer">
                      <DollarSign className="mr-2 h-4 w-4" />
                      <span>Top Up Saldo</span>
                    </DropdownMenuItem>
                    {user?.isAdmin && (
                      <DropdownMenuItem asChild>
                        <Link to="/admin" className="flex items-center cursor-pointer">
                          <Settings className="mr-2 h-4 w-4" />
                          <span>Admin</span>
                        </Link>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout} className="flex items-center cursor-pointer">
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Keluar</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login">
                  <Button variant="ghost">Masuk</Button>
                </Link>
                <Link to="/register">
                  <Button>Daftar</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <TopUpModal 
        isOpen={isTopUpModalOpen} 
        onClose={() => setIsTopUpModalOpen(false)}
        onTopUp={handleTopUp}
      />
    </header>
  );
};

export default Header;
