
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Car, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { 
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';

const Register = () => {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [province, setProvince] = useState('');
  const [city, setCity] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (step === 1) {
      // Validate first step
      if (!email || !username) {
        toast({
          title: "Missing Information",
          description: "Please fill in all required fields.",
          variant: "destructive"
        });
        return;
      }
      setStep(2);
      return;
    }
    
    // Validate second step
    if (password !== confirmPassword) {
      toast({
        title: "Passwords Don't Match",
        description: "Please make sure your passwords match.",
        variant: "destructive"
      });
      return;
    }
    
    if (!agreed) {
      toast({
        title: "Terms Agreement Required",
        description: "You must agree to the terms and conditions to continue.",
        variant: "destructive"
      });
      return;
    }
    
    setLoading(true);
    
    // Simulate registration process
    setTimeout(() => {
      setLoading(false);
      setStep(3);
    }, 1500);
  };

  // List of Indonesian provinces and cities
  const provinces = [
    "DKI Jakarta",
    "Jawa Barat",
    "Jawa Tengah", 
    "Jawa Timur",
    "Bali",
    "Sumatera Utara",
    "Sumatera Barat",
    "Sulawesi Selatan"
  ];

  const cities = {
    "DKI Jakarta": ["Jakarta Pusat", "Jakarta Selatan", "Jakarta Barat", "Jakarta Timur", "Jakarta Utara"],
    "Jawa Barat": ["Bandung", "Bogor", "Depok", "Bekasi", "Cimahi"],
    "Jawa Tengah": ["Semarang", "Solo", "Yogyakarta", "Magelang", "Pekalongan"],
    "Jawa Timur": ["Surabaya", "Malang", "Sidoarjo", "Kediri", "Gresik"],
    "Bali": ["Denpasar", "Badung", "Gianyar", "Tabanan", "Buleleng"],
    "Sumatera Utara": ["Medan", "Binjai", "Deli Serdang", "Pematangsiantar", "Tebing Tinggi"],
    "Sumatera Barat": ["Padang", "Bukittinggi", "Payakumbuh", "Padang Panjang", "Solok"],
    "Sulawesi Selatan": ["Makassar", "Gowa", "Maros", "Takalar", "Jeneponto"]
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center justify-center">
            <Car className="h-10 w-10 text-auction-red" />
            <span className="ml-2 text-3xl font-bold text-auction-blue">LelangMobil</span>
          </Link>
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">Buat Akun Anda</h2>
          <p className="mt-2 text-sm text-gray-600">
            Atau{' '}
            <Link to="/login" className="font-medium text-auction-blue hover:text-auction-light-blue">
              masuk ke akun yang sudah ada
            </Link>
          </p>
        </div>
        
        <div className="bg-white p-8 shadow rounded-lg">
          {step === 3 ? (
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <CheckCircle className="h-16 w-16 text-green-500" />
              </div>
              <h3 className="text-xl font-bold">Registrasi Berhasil!</h3>
              <p className="text-gray-600">
                Akun Anda berhasil dibuat. Silahkan periksa email Anda untuk verifikasi akun.
              </p>
              <div className="pt-4">
                <Link to="/login">
                  <Button className="w-full bg-auction-blue hover:bg-opacity-90">
                    Lanjut ke Halaman Login
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Progress Steps */}
              <div className="flex justify-between mb-4">
                <div className={`flex flex-col items-center flex-1 ${step >= 1 ? 'text-auction-blue' : 'text-gray-400'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    step >= 1 ? 'bg-auction-blue text-white' : 'bg-gray-200 text-gray-500'
                  }`}>
                    1
                  </div>
                  <span className="text-xs mt-1">Akun</span>
                </div>
                <div className="flex-1 flex items-center">
                  <div className={`h-1 w-full ${step >= 2 ? 'bg-auction-blue' : 'bg-gray-200'}`}></div>
                </div>
                <div className={`flex flex-col items-center flex-1 ${step >= 2 ? 'text-auction-blue' : 'text-gray-400'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    step >= 2 ? 'bg-auction-blue text-white' : 'bg-gray-200 text-gray-500'
                  }`}>
                    2
                  </div>
                  <span className="text-xs mt-1">Keamanan</span>
                </div>
              </div>
              
              {step === 1 && (
                <>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                      Alamat Email
                    </label>
                    <div className="mt-1">
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="email@anda.com"
                        className="auction-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                      Username
                    </label>
                    <div className="mt-1">
                      <Input
                        id="username"
                        name="username"
                        type="text"
                        autoComplete="username"
                        required
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="username"
                        className="auction-input"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="province" className="block text-sm font-medium text-gray-700">
                      Provinsi
                    </label>
                    <div className="mt-1">
                      <Select value={province} onValueChange={setProvince}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Pilih provinsi" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectLabel>Provinsi</SelectLabel>
                            {provinces.map((prov) => (
                              <SelectItem key={prov} value={prov}>
                                {prov}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {province && (
                    <div>
                      <label htmlFor="city" className="block text-sm font-medium text-gray-700">
                        Kota
                      </label>
                      <div className="mt-1">
                        <Select value={city} onValueChange={setCity}>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Pilih kota" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              <SelectLabel>Kota</SelectLabel>
                              {province && cities[province as keyof typeof cities]?.map((cityName) => (
                                <SelectItem key={cityName} value={cityName}>
                                  {cityName}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  )}
                </>
              )}
              
              {step === 2 && (
                <>
                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                      Password
                    </label>
                    <div className="mt-1">
                      <Input
                        id="password"
                        name="password"
                        type="password"
                        autoComplete="new-password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="auction-input"
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Minimal 8 karakter dan termasuk nomor dan simbol
                    </p>
                  </div>

                  <div>
                    <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700">
                      Konfirmasi Password
                    </label>
                    <div className="mt-1">
                      <Input
                        id="confirm-password"
                        name="confirm-password"
                        type="password"
                        autoComplete="new-password"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className="auction-input"
                      />
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Checkbox 
                      id="terms" 
                      checked={agreed} 
                      onCheckedChange={(checked) => setAgreed(!!checked)}
                    />
                    <label htmlFor="terms" className="ml-2 block text-sm text-gray-900">
                      Saya menyetujui{' '}
                      <Link to="/terms" className="font-medium text-auction-blue hover:text-auction-light-blue">
                        Syarat dan Ketentuan
                      </Link>{' '}
                      dan{' '}
                      <Link to="/privacy" className="font-medium text-auction-blue hover:text-auction-light-blue">
                        Kebijakan Privasi
                      </Link>
                    </label>
                  </div>
                </>
              )}

              <div className={step === 1 ? "flex justify-end" : "flex justify-between"}>
                {step === 2 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(1)}
                  >
                    Kembali
                  </Button>
                )}
                
                <Button
                  type="submit"
                  className="bg-auction-blue hover:bg-opacity-90"
                  disabled={loading}
                >
                  {loading ? 'Memproses...' : step === 1 ? 'Lanjutkan' : 'Buat Akun'}
                </Button>
              </div>
            </form>
          )}
        </div>
        
        <div className="text-center text-sm text-gray-600">
          <Link to="/" className="font-medium text-auction-blue hover:text-auction-light-blue">
            Kembali ke beranda
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;

