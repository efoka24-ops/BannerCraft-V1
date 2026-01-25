import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface PaymentProps {
  planId: string;
  onSuccess: () => void;
}

export function Payment({ planId, onSuccess }: PaymentProps) {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('237');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [transactionRef, setTransactionRef] = useState('');

  const planPrices: Record<string, number> = {
    premium: 5900,
    entreprise: 32000,
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      // Validate phone format
      if (!/^237\d{8,9}$/.test(phone)) {
        throw new Error('Format du téléphone invalide. Utilisez : 237xxxxxxxxx');
      }

      if (!email || !email.includes('@')) {
        throw new Error('Email invalide');
      }

      // Call base44 function to initiate payment
      const response = await fetch('/api/payment/initiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planId,
          email,
          phone,
          amount: planPrices[planId] || 0,
        }),
      });

      if (!response.ok) {
        throw new Error('Erreur lors de l\'initiation du paiement');
      }

      const data = await response.json();
      setTransactionRef(data.reference || data.transactionId);
      setSuccess(true);

      setTimeout(() => {
        onSuccess();
      }, 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-8"
      >
        <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
        <h3 className="text-lg font-semibold text-white mb-2">Paiement initié !</h3>
        <p className="text-slate-400 text-center mb-4">
          Vérifiez votre téléphone pour autoriser le paiement avec votre code PIN.
        </p>
        <p className="text-sm text-slate-500">Référence : {transactionRef}</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start gap-3 p-3 bg-red-500/10 border border-red-500/20 rounded-lg"
        >
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-400">{error}</p>
        </motion.div>
      )}

      <div className="space-y-2">
        <Label htmlFor="email" className="text-slate-200">
          Email
        </Label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="votre@email.com"
          className="bg-slate-700 border-slate-600 text-white"
          disabled={loading}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone" className="text-slate-200">
          Numéro de téléphone
        </Label>
        <Input
          id="phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="237612345678"
          className="bg-slate-700 border-slate-600 text-white"
          disabled={loading}
          required
        />
        <p className="text-xs text-slate-500">Format : 237xxxxxxxxx (MTN ou Orange)</p>
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-purple-600 hover:bg-purple-700 text-white mt-6"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Traitement...
          </>
        ) : (
          `Payer ${planPrices[planId]?.toLocaleString('fr-FR')} FCFA`
        )}
      </Button>

      <p className="text-xs text-slate-500 text-center">
        🔒 Paiement sécurisé via CamPay (MTN & Orange)
      </p>
    </form>
  );
}
