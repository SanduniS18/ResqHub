import React, { useState } from 'react';
import { ShieldCheck, ExternalLink } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Textarea } from '../../../components/ui/Textarea';
import { FormField } from '../../../components/forms/FormField';
import { useAuth } from '../../../hooks/useAuth';

export interface DonationFormProps {
  onInitiate: (data: {
    donorName: string;
    donorEmail: string;
    amount: number;
    isAnonymous: boolean;
    message?: string;
  }) => void;
  isLoading?: boolean;
}

const PRESET_AMOUNTS = [500, 1000, 2500, 5000];

export const DonationForm: React.FC<DonationFormProps> = ({ onInitiate, isLoading }) => {
  const { user } = useAuth();
  const [amount, setAmount] = useState<number>(2500);
  const [donorName, setDonorName] = useState(user?.fullName || '');
  const [donorEmail, setDonorEmail] = useState(user?.email || '');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || amount < 100) {
      setError('Minimum donation amount is LKR 100.');
      return;
    }
    if (!donorName.trim() || !donorEmail.trim()) {
      setError('Please enter your name and email address for the receipt.');
      return;
    }
    setError('');
    onInitiate({
      donorName: donorName.trim(),
      donorEmail: donorEmail.trim(),
      amount,
      isAnonymous,
      message: message.trim() || undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <p className="mb-2 text-sm font-medium text-[#26352E]">Select Amount (LKR)</p>
        <div className="grid grid-cols-4 gap-2">
          {PRESET_AMOUNTS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setAmount(preset)}
              className={`rounded-xl border py-2.5 text-xs font-semibold transition-colors ${
                amount === preset
                  ? 'border-[#176B52] bg-[#176B52] text-white'
                  : 'border-[#E2E9E4] bg-white text-[#26352E] hover:border-[#176B52]'
              }`}
            >
              {preset.toLocaleString()}
            </button>
          ))}
        </div>
      </div>

      <FormField label="Custom Amount (LKR)" required error={error}>
        <Input
          type="number"
          min={100}
          step={100}
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
        />
      </FormField>

      <FormField label="Your Name" required>
        <Input
          value={donorName}
          onChange={(e) => setDonorName(e.target.value)}
          placeholder="Full name for donation receipt"
          required
        />
      </FormField>

      <FormField label="Email Address (for receipt)" required>
        <Input
          type="email"
          value={donorEmail}
          onChange={(e) => setDonorEmail(e.target.value)}
          placeholder="you@example.com"
          required
        />
      </FormField>

      <FormField label="Message of Support (optional)">
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Leave an encouraging note for the sanctuary team..."
          className="min-h-[72px]"
        />
      </FormField>

      <label className="inline-flex items-center gap-2 text-xs text-[#495750] cursor-pointer">
        <input
          type="checkbox"
          checked={isAnonymous}
          onChange={(e) => setIsAnonymous(e.target.checked)}
          className="h-4 w-4 rounded border-[#E2E9E4] accent-[#176B52]"
        />
        Display my donation anonymously on public lists
      </label>

      {/* BR-26 Security Notice: No card inputs or CVVs inside ResQHub */}
      <div className="flex items-start gap-2.5 rounded-xl border border-[#C5E6D6] bg-[#E9F5EF]/70 p-3 text-xs text-[#176B52]">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
        <p className="leading-relaxed">
          ResQHub creates a <strong>PENDING</strong> donation record and redirects you to our
          external third-party payment gateway. We never collect or store card numbers or CVV
          values. Totals update only after verified server-side confirmation.
        </p>
      </div>

      <Button
        type="submit"
        fullWidth
        size="lg"
        isLoading={isLoading}
        rightIcon={<ExternalLink className="h-4 w-4" />}
      >
        Proceed to External Payment Gateway
      </Button>
    </form>
  );
};
