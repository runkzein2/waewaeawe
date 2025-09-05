
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { CreditCard, Info } from 'lucide-react';

interface TopUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTopUp: (amount: number) => void;
}

const TopUpModal = ({ isOpen, onClose, onTopUp }: TopUpModalProps) => {
  const [amount, setAmount] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState<string>('bank_transfer');
  const { toast } = useToast();

  const handleTopUp = () => {
    if (amount < 100000) {
      toast({
        variant: "destructive",
        title: "Jumlah tidak valid",
        description: "Minimum top up adalah Rp 100.000",
      });
      return;
    }

    onTopUp(amount);
    toast({
      title: "Permintaan Top Up Berhasil",
      description: "Admin akan memverifikasi pembayaran Anda segera.",
    });
    onClose();
  };

  const predefinedAmounts = [100000, 500000, 1000000, 5000000, 10000000];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">Top Up Saldo</DialogTitle>
          <DialogDescription>
            Tambah saldo untuk mulai melakukan penawaran di lelang
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Pilih Jumlah</label>
            <div className="grid grid-cols-3 gap-2">
              {predefinedAmounts.map(amt => (
                <Button 
                  key={amt} 
                  variant={amount === amt ? "default" : "outline"} 
                  onClick={() => setAmount(amt)}
                  className="w-full"
                >
                  {new Intl.NumberFormat('id-ID', {
                    style: 'currency',
                    currency: 'IDR',
                    minimumFractionDigits: 0
                  }).format(amt)}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Atau Masukkan Jumlah Kustom</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">Rp</span>
              <Input 
                type="number" 
                value={amount || ''} 
                onChange={(e) => setAmount(Number(e.target.value))} 
                className="pl-10"
                placeholder="Misal: 2000000"
              />
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <label className="text-sm font-medium">Pilih Metode Pembayaran</label>
            <div className="grid grid-cols-1 gap-2">
              <div 
                className={`flex items-center gap-3 border rounded-lg p-3 cursor-pointer ${paymentMethod === 'bank_transfer' ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}
                onClick={() => setPaymentMethod('bank_transfer')}
              >
                <CreditCard className="h-5 w-5 text-blue-600" />
                <div className="flex-1">
                  <p className="font-medium">Transfer Bank</p>
                  <p className="text-sm text-gray-500">BCA, Mandiri, BNI, BRI</p>
                </div>
                <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center border-blue-500">
                  {paymentMethod === 'bank_transfer' && <div className="w-3 h-3 bg-blue-500 rounded-full"></div>}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 flex items-start gap-2">
            <Info className="h-5 w-5 text-amber-500 mt-0.5" />
            <p className="text-sm text-amber-800">
              Setelah melakukan pembayaran, saldo akan ditambahkan setelah diverifikasi oleh admin.
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Batal</Button>
          <Button onClick={handleTopUp} disabled={amount <= 0}>
            Lanjutkan Pembayaran
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default TopUpModal;
