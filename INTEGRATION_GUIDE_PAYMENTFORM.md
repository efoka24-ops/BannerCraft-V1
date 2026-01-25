# 🔧 Integration Guide: PaymentForm in Pricing Page

This guide shows you how to integrate the PaymentForm component into your Pricing.tsx page to enable payment processing.

## Current State

Your `pages/Pricing.tsx` currently:
- ✅ Displays 4 pricing plans
- ✅ Has `handleSelectPlan` function
- ❌ Doesn't show PaymentForm when plan is selected

## Integration Steps

### Step 1: Update Pricing.tsx Imports

Add these imports to the top of `pages/Pricing.tsx`:

```typescript
import { useState } from 'react';
import { PaymentForm } from '@/components/payment';
import type { Plan } from '@/types/pricing';
import { useUser } from '@/contexts/UserContext';
```

### Step 2: Add State Management

Inside the Pricing component, add state to track selected plan:

```typescript
export default function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const { updatePlan } = useUser();
```

### Step 3: Update handleSelectPlan Function

Replace your existing `handleSelectPlan` function:

```typescript
const handleSelectPlan = (planId: Plan) => {
  if (planId === 'free') {
    // Free plan doesn't need payment
    updatePlan('free', 2);
    // Show success message
    return;
  }
  
  // For paid plans, show payment form
  setSelectedPlan(planId);
};
```

### Step 4: Add PaymentForm Dialog/Modal

Add this code in your JSX (inside the return statement, after your plans grid):

```typescript
{/* Payment Form Modal */}
{selectedPlan && selectedPlan !== 'free' && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-lg p-8 max-w-md w-full">
      <PaymentForm
        planId={selectedPlan}
        onSuccess={(transactionId) => {
          console.log('✅ Payment successful:', transactionId);
          
          // Update user plan in context
          const planData = PRICING_PLANS[selectedPlan];
          updatePlan(selectedPlan, planData.operations);
          
          // Close modal after brief delay
          setTimeout(() => {
            setSelectedPlan(null);
            // Optional: show success toast/notification
          }, 2000);
        }}
        onError={(error) => {
          console.error('❌ Payment error:', error);
          // Optional: show error toast/notification
        }}
        onClose={() => {
          setSelectedPlan(null);
        }}
      />
    </div>
  </div>
)}
```

## Alternative: Using a Dialog Component

If you want to use Shadcn's Dialog component (cleaner):

```typescript
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { PaymentForm } from '@/components/payment';

export default function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const { updatePlan } = useUser();

  return (
    <>
      {/* Your existing plans grid */}
      {/* ... */}

      {/* Payment Dialog */}
      <Dialog open={!!selectedPlan} onOpenChange={setSelectedPlan}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Upgrade Your Plan</DialogTitle>
            <DialogDescription>
              Complete your payment to unlock more features
            </DialogDescription>
          </DialogHeader>
          
          {selectedPlan && selectedPlan !== 'free' && (
            <PaymentForm
              planId={selectedPlan}
              onSuccess={(transactionId) => {
                const planData = PRICING_PLANS[selectedPlan];
                updatePlan(selectedPlan, planData.operations);
                
                setTimeout(() => {
                  setSelectedPlan(null);
                }, 2000);
              }}
              onError={(error) => {
                console.error('Payment error:', error);
              }}
              onClose={() => setSelectedPlan(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
```

## Step 5: Update UserContext (if not done already)

Make sure your `UserContext.tsx` has the `updatePlan` function:

```typescript
const updatePlan = (plan: Plan, operations: number) => {
  setUserPlan(plan);
  setOperationsLimit(operations);
  setOperationsUsed(0);
  setLastReset(new Date());
  
  // Save to localStorage
  localStorage.setItem('userPlan', JSON.stringify(plan));
  localStorage.setItem('operationsLimit', JSON.stringify(operations));
  localStorage.setItem('operationsUsed', JSON.stringify(0));
  localStorage.setItem('lastReset', JSON.stringify(new Date()));
};
```

## Full Example: Updated Pricing.tsx

Here's what your complete Pricing.tsx should look like:

```typescript
import React, { useState } from 'react';
import { Zap, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { PaymentForm } from '@/components/payment';
import { PRICING_PLANS, type Plan } from '@/types/pricing';
import { useUser } from '@/contexts/UserContext';

export default function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const { userPlan, updatePlan } = useUser();

  const handleSelectPlan = (planId: Plan) => {
    if (planId === 'free') {
      updatePlan('free', 2);
      return;
    }
    setSelectedPlan(planId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12 px-4">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">💰 Plans & Pricing</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Choose the perfect plan for your banner creation needs
        </p>
      </div>

      {/* Plans Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {Object.entries(PRICING_PLANS).map(([planId, plan]) => (
          <Card
            key={planId}
            className={`relative transition-all hover:shadow-lg ${
              userPlan === planId ? 'ring-2 ring-blue-500 shadow-lg' : ''
            }`}
          >
            {/* Badge */}
            {userPlan === planId && (
              <Badge className="absolute -top-3 left-4 bg-blue-600">
                ✓ Plan actuel
              </Badge>
            )}
            {planId === 'pro' && (
              <Badge className="absolute -top-3 left-4 bg-amber-500">
                ⭐ Populaire
              </Badge>
            )}

            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-500" />
                {plan.name}
              </CardTitle>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Price */}
              <div className="text-3xl font-bold">
                {plan.price}
                <span className="text-sm font-normal text-gray-600 ml-2">
                  {plan.currency}
                </span>
              </div>

              {/* Operations */}
              <div className="space-y-2">
                <p className="font-semibold text-gray-900">
                  {plan.operations} créations
                </p>
                <p className="text-sm text-gray-600">
                  {plan.operations === 999999
                    ? 'Créations illimitées par mois'
                    : `créations de bannières par mois`}
                </p>
              </div>

              {/* Features */}
              <ul className="space-y-2">
                {[
                  'Accès aux templates',
                  'Support standard',
                  'Téléchargement PNG',
                  plan.operations > 2 && 'Support prioritaire',
                ]
                  .filter(Boolean)
                  .map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-green-500" />
                      {feature}
                    </li>
                  ))}
              </ul>

              {/* CTA Button */}
              <Button
                onClick={() => handleSelectPlan(planId as Plan)}
                disabled={userPlan === planId}
                className={`w-full ${
                  userPlan === planId
                    ? 'bg-gray-300 cursor-not-allowed'
                    : planId === 'pro'
                      ? 'bg-amber-500 hover:bg-amber-600'
                      : 'bg-blue-600 hover:bg-blue-700'
                }`}
              >
                {userPlan === planId ? '✓ Plan actuel' : 'Choisir ce plan'}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Payment Dialog */}
      <Dialog open={!!selectedPlan} onOpenChange={() => setSelectedPlan(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Upgrade Your Plan</DialogTitle>
            <DialogDescription>
              Complete your payment to unlock more banner creations
            </DialogDescription>
          </DialogHeader>

          {selectedPlan && selectedPlan !== 'free' && (
            <PaymentForm
              planId={selectedPlan}
              onSuccess={(transactionId) => {
                console.log('✅ Payment successful:', transactionId);
                
                // Update plan
                const planData = PRICING_PLANS[selectedPlan];
                updatePlan(selectedPlan, planData.operations);
                
                // Show success and close
                setTimeout(() => {
                  setSelectedPlan(null);
                }, 2000);
              }}
              onError={(error) => {
                console.error('❌ Payment error:', error);
              }}
              onClose={() => setSelectedPlan(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
```

## Testing Your Integration

### Test 1: Free Plan Selection
1. Click "Choisir ce plan" on Free plan
2. Should immediately update (no payment required)
3. Counter should update to 2 operations

### Test 2: Paid Plan Selection
1. Click "Choisir ce plan" on Starter/Pro/Unlimited
2. PaymentForm dialog should appear
3. Enter email and click "Proceed"
4. Should be redirected to payment page

### Test 3: After Payment
1. Complete payment in test
2. Webhook should update backend
3. Frontend should show success
4. User context should update
5. Operations limit should change

## Troubleshooting

### Dialog Doesn't Show
```typescript
// Check selectedPlan is being set
console.log('Selected plan:', selectedPlan);

// Check Dialog is imported correctly
import { Dialog } from '@/components/ui/dialog';
```

### Payment Form Not Displaying
```typescript
// Verify PaymentForm component exists
import { PaymentForm } from '@/components/payment';

// Check backend is running
curl http://localhost:3000/health
```

### After Payment: Nothing Happens
```typescript
// Check updatePlan is being called
const { updatePlan } = useUser();
console.log('Update plan called with:', planId);

// Check UserContext has updatePlan function
// Add to UserContext.tsx if missing
```

## Tips & Best Practices

1. **Loading States**: PaymentForm handles loading, but you can add your own
2. **Error Handling**: Show error toast/notification on payment failure
3. **Success Feedback**: Show toast on successful upgrade
4. **Validation**: PaymentForm validates email, but you can add more
5. **UX**: Close dialog smoothly after payment
6. **Analytics**: Log plan upgrades for metrics

## Next Steps

After integration, you can:
1. ✅ Test full payment flow locally
2. ✅ Add success/error toast notifications
3. ✅ Deploy backend to production
4. ✅ Deploy frontend to production
5. ✅ Monitor payment transactions
6. ✅ Optimize pricing strategy

---

**Ready to integrate?** Follow the steps above and test locally first! 🚀
