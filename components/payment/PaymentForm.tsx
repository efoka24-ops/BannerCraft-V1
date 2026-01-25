import React, { useState } from 'react';
import { Loader2, AlertCircle, CheckCircle, Zap } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PRICING_PLANS, type Plan } from '@/types/pricing';
import { initiatePayment } from '@/services/paymentService';

interface PaymentFormProps {
  planId: Plan;
  onSuccess?: (transactionId: string) => void;
  onError?: (error: string) => void;
  onClose?: () => void;
}

/**
 * PaymentForm Component
 * Handles payment initiation and displays payment status
 */
const PaymentForm: React.FC<PaymentFormProps> = ({
  planId,
  onSuccess,
  onError,
  onClose,
}) => {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('237'); // Default to Cameroon code
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [transactionId, setTransactionId] = useState<string | null>(null);

  const plan = PRICING_PLANS[planId];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      setError('❌ Veuillez entrer une adresse email valide');
      return;
    }

    if (!phone || !phone.match(/^237\d{8,9}$/)) {
      setError('❌ Numéro de téléphone invalide. Format: 237xxxxxxxxx');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Get userId from localStorage if available
      const userIdStr = localStorage.getItem('userId');
      const userId = userIdStr ? JSON.parse(userIdStr) : undefined;

      console.log('🔄 Initiating payment...', { planId, email, phone, userId });

      const response = await initiatePayment(planId, email, phone, userId);

      if (!response.success) {
        throw new Error(response.message || 'Payment initiation failed');
      }

      console.log('✅ Payment initiated:', response);

      setSuccess(true);
      const txnId = response.transactionId || `txn-${Date.now()}`;
      setTransactionId(txnId);

      if (onSuccess) {
        onSuccess(txnId);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Payment error';
      console.error('❌ Payment error:', errorMessage);
      setError(errorMessage);

      if (onError) {
        onError(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  // Success state
  if (success && transactionId) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <CheckCircle className="w-12 h-12 text-green-500" />
          </div>
          <CardTitle>✅ Paiement en cours</CardTitle>
          <CardDescription>
            Vous allez être redirigé vers Pabbly
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 space-y-2">
            <p className="text-sm font-medium text-green-900">
              ID Transactionnel: {transactionId}
            </p>
            <p className="text-sm text-green-700">
              Votre paiement de <strong>{plan.price} {plan.currency}</strong> pour le plan{' '}
              <strong>{plan.name}</strong> a été initié avec succès.
            </p>
            <p className="text-xs text-green-600 mt-2">
              Vous recevrez une notification sur votre téléphone pour confirmer le paiement par mobile money (MTN ou Orange).
            </p>
          </div>

          <div className="space-y-2">
            <Label className="text-xs text-gray-600">
              Veuillez autorisez le paiement en entrant votre code PIN mobile money. Cela vous donnera accès à{' '}
              <strong>{plan.operations === 999999 ? '∞ illimitées' : `${plan.operations}`}</strong> opérations de création de bannières.
            </Label>
          </div>

          <div className="pt-4 border-t">
            <p className="text-xs text-gray-500 mb-3">
              Vérifiez votre téléphone pour la notification de paiement.
            </p>
            {onClose && (
              <Button variant="outline" className="w-full" onClick={onClose}>
                Fermer
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md bg-white shadow-2xl max-h-[85vh] overflow-y-auto">
      <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg sticky top-0 z-10">
        <div className="flex items-center gap-2 mb-1">
          <Zap className="w-5 h-5 text-yellow-300" />
          <CardTitle className="text-white text-xl">{plan.name}</CardTitle>
        </div>
        <CardDescription className="text-blue-100 text-sm">
          {plan.operations} créations/mois
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-3 pt-4 pb-4">
          {/* Price Display */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 border-2 border-blue-700 rounded-lg p-3 text-white">
            <div className="text-center">
              <p className="text-xs font-medium text-blue-100 mb-1">Prix du plan</p>
              <p className="text-3xl font-bold text-white">
                {plan.price} <span className="text-lg font-semibold">{plan.currency}</span>
              </p>
              {plan.billingPeriod && (
                <p className="text-xs text-blue-100 mt-1 font-medium">{plan.billingPeriod}</p>
              )}
            </div>
          </div>

          {/* Features List */}
          <div className="space-y-2 bg-gray-50 rounded-lg p-3 border border-gray-200">
            <Label className="text-sm font-bold text-gray-900">✨ Avantages :</Label>
            <ul className="text-xs space-y-1">
              <li className="flex items-center gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span className="text-gray-900 font-medium">{plan.operations === 999999 ? '∞ Illimitées' : `${plan.operations}/mois`}</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span className="text-gray-900 font-medium">Templates premium</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span className="text-gray-900 font-medium">Support prioritaire</span>
              </li>
            </ul>
          </div>

          {/* Email Input */}
          <div className="space-y-1.5">
            <Label htmlFor="email" className="text-sm font-bold text-gray-900">
              📧 Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="votre@email.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError(null);
              }}
              disabled={loading}
              required
              className="text-sm h-9 bg-white border-2 border-gray-300 focus:border-blue-600 text-gray-900 placeholder:text-gray-500"
            />
            <p className="text-xs text-gray-700 font-medium">
              Nous utiliserons cet email pour la confirmation
            </p>
          </div>

          {/* Phone Input */}
          <div className="space-y-1.5">
            <Label htmlFor="phone" className="text-sm font-bold text-gray-900">
              📱 Numéro Mobile
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="237XXXXXXXXX"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setError(null);
              }}
              disabled={loading}
              required
              className="text-sm h-9 bg-white border-2 border-gray-300 focus:border-blue-600 text-gray-900 placeholder:text-gray-500"
            />
            <p className="text-xs text-gray-700 font-medium">
              Format: 237 suivi de 8-9 chiffres (MTN ou Orange)
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <Alert variant="destructive" className="border-2 bg-red-50">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="text-sm font-medium text-red-800">{error}</AlertDescription>
            </Alert>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={loading || !email || !phone}
            className="w-full h-10 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 text-white text-sm font-bold rounded-lg"
            size="lg"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Initiation...
              </>
            ) : (
              <>
                <Zap className="w-4 h-4 mr-2" />
                Payer - {plan.price} {plan.currency}
              </>
            )}
          </Button>

          {/* Additional Info */}
          <div className="pt-2 border-t-2 border-gray-200">
            <p className="text-xs text-gray-700 text-center font-medium">
              🔒 Paiement sécurisé via CamPay (MTN & Orange)
            </p>
          </div>

          {onClose && (
            <Button variant="outline" className="w-full h-9 border-2 text-gray-900 font-bold text-sm" onClick={onClose} disabled={loading}>
              Annuler
            </Button>
          )}
        </form>
      </CardContent>
    </Card>
  );
};

export default PaymentForm;
