import React, { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle, Clock, Loader2 } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { checkTransactionStatus } from '@/services/paymentService';

export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'checking';

interface PaymentStatusProps {
  transactionId: string;
  onStatusChange?: (status: PaymentStatus) => void;
  autoRefresh?: boolean;
  refreshInterval?: number;
}

/**
 * PaymentStatus Component
 * Displays the current status of a payment transaction
 */
const PaymentStatus: React.FC<PaymentStatusProps> = ({
  transactionId,
  onStatusChange,
  autoRefresh = true,
  refreshInterval = 5000,
}) => {
  const [status, setStatus] = useState<PaymentStatus>('checking');
  const [transactionData, setTransactionData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [lastChecked, setLastChecked] = useState<Date | null>(null);

  const fetchStatus = async () => {
    try {
      setStatus('checking');
      const response = await checkTransactionStatus(transactionId);

      if (response.success) {
        const paymentStatus = response.status as PaymentStatus;
        setStatus(paymentStatus);
        setTransactionData(response.data);
        setError(null);

        if (onStatusChange) {
          onStatusChange(paymentStatus);
        }
      } else {
        setError(response.message || 'Unable to check payment status');
        setStatus('failed');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Status check failed';
      setError(errorMessage);
      setStatus('failed');
    } finally {
      setLastChecked(new Date());
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchStatus();
  }, [transactionId]);

  // Auto-refresh if enabled
  useEffect(() => {
    if (!autoRefresh || status === 'completed' || status === 'failed') {
      return;
    }

    const interval = setInterval(fetchStatus, refreshInterval);
    return () => clearInterval(interval);
  }, [autoRefresh, status, refreshInterval]);

  const getStatusIcon = () => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-8 h-8 text-green-500" />;
      case 'failed':
        return <AlertCircle className="w-8 h-8 text-red-500" />;
      case 'pending':
        return <Clock className="w-8 h-8 text-yellow-500 animate-pulse" />;
      case 'checking':
        return <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />;
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'completed':
        return 'Paiement complété';
      case 'failed':
        return 'Paiement échoué';
      case 'pending':
        return 'Paiement en attente';
      case 'checking':
        return 'Vérification en cours...';
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'completed':
        return 'bg-green-50 border-green-200';
      case 'failed':
        return 'bg-red-50 border-red-200';
      case 'pending':
        return 'bg-yellow-50 border-yellow-200';
      case 'checking':
        return 'bg-blue-50 border-blue-200';
    }
  };

  return (
    <Card className={`w-full max-w-md ${getStatusColor()}`}>
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">{getStatusIcon()}</div>
        <CardTitle>{getStatusText()}</CardTitle>
        <CardDescription>ID Transaction: {transactionId.slice(-8)}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Transaction Details */}
        {transactionData && (
          <div className="space-y-3 text-sm">
            {transactionData.amount && (
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600">Montant:</span>
                <span className="font-semibold">
                  {transactionData.amount} {transactionData.currency || 'FCFA'}
                </span>
              </div>
            )}

            {transactionData.planId && (
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600">Plan:</span>
                <span className="font-semibold capitalize">{transactionData.planId}</span>
              </div>
            )}

            {transactionData.email && (
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600">Email:</span>
                <span className="font-semibold text-xs">{transactionData.email}</span>
              </div>
            )}

            {transactionData.createdAt && (
              <div className="flex justify-between py-2">
                <span className="text-gray-600">Créé:</span>
                <span className="font-semibold text-xs">
                  {new Date(transactionData.createdAt).toLocaleDateString('fr-FR', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Error Alert */}
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-xs">{error}</AlertDescription>
          </Alert>
        )}

        {/* Status-specific messages */}
        {status === 'pending' && (
          <Alert>
            <Clock className="h-4 w-4" />
            <AlertDescription className="text-xs">
              Votre paiement est en cours de traitement. Veuillez patienter...
            </AlertDescription>
          </Alert>
        )}

        {status === 'completed' && (
          <Alert className="border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-xs text-green-800">
              ✅ Votre paiement a été reçu avec succès. Vous pouvez maintenant accéder à votre plan.
            </AlertDescription>
          </Alert>
        )}

        {status === 'failed' && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-xs">
              ❌ Le paiement n'a pas pu être traité. Veuillez réessayer ou contacter le support.
            </AlertDescription>
          </Alert>
        )}

        {/* Last checked info */}
        {lastChecked && (
          <p className="text-xs text-gray-500 text-center">
            Dernière vérification: {lastChecked.toLocaleTimeString('fr-FR')}
          </p>
        )}

        {/* Manual refresh suggestion */}
        {(status === 'pending' || status === 'failed') && (
          <button
            onClick={fetchStatus}
            disabled={status === 'checking'}
            className="w-full px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded border border-blue-200 disabled:opacity-50"
          >
            {status === 'checking' ? 'Vérification...' : '🔄 Vérifier l\'état'}
          </button>
        )}
      </CardContent>
    </Card>
  );
};

export default PaymentStatus;
