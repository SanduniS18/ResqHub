import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, BadgeCheck, CheckCircle2, Clock, ShieldCheck, XCircle } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Badge, getPaymentStatusBadgeVariant } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { EmptyState } from '../../../components/common/EmptyState';
import { DonationForm } from '../components/DonationForm';
import { donationService } from '../donationService';
import { useAuth } from '../../../hooks/useAuth';
import { calculateProgressPercentage, formatCurrency } from '../../../utils/formatCurrency';
import { ROUTES } from '../../../routes/routePaths';
import type { DonationRecord } from '../../../types/donation.types';

export const CampaignDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [refreshTick, setRefreshTick] = useState(0);
  const [activeDonation, setActiveDonation] = useState<DonationRecord | null>(null);
  const [verifying, setVerifying] = useState(false);

  void refreshTick;
  const campaign = id ? donationService.getCampaignById(id) : undefined;

  if (!campaign) {
    return (
      <EmptyState
        title="Campaign not found"
        description="This donation campaign could not be located."
        actionLabel="Browse Campaigns"
        onAction={() => navigate(ROUTES.DONATION_CAMPAIGNS)}
      />
    );
  }

  const progress = calculateProgressPercentage(campaign.receivedAmount, campaign.targetAmount);

  const simulateGatewayOutcome = async (outcome: 'SUCCESS' | 'CANCELLED' | 'FAILED') => {
    if (!activeDonation) return;
    setVerifying(true);
    await new Promise((r) => setTimeout(r, 700));
    const updated = donationService.verifyGatewayPayment(activeDonation.id, outcome);
    if (updated) setActiveDonation(updated);
    setVerifying(false);
    setRefreshTick((t) => t + 1);
  };

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#176B52] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Donation Campaigns
      </button>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <Card padding="none" className="overflow-hidden">
            <img
              src={campaign.imageUrl}
              alt={campaign.title}
              className="aspect-[16/9] w-full object-cover"
            />
            <div className="space-y-4 p-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="green">{campaign.category}</Badge>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#176B52]">
                  <BadgeCheck className="h-4 w-4 text-[#238B68]" />
                  {campaign.organizationName} (Verified)
                </span>
              </div>

              <h1 className="text-2xl font-bold text-[#26352E]">{campaign.title}</h1>
              <p className="text-sm leading-relaxed text-[#495750]">{campaign.description}</p>

              <div className="space-y-2 rounded-2xl border border-[#E2E9E4] bg-[#F7F9F7] p-4">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs text-[#6B7770]">Verified Received Total</p>
                    <p className="text-2xl font-bold text-[#176B52]">
                      {formatCurrency(campaign.receivedAmount)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-[#6B7770]">Target Amount</p>
                    <p className="text-base font-semibold text-[#26352E]">
                      {formatCurrency(campaign.targetAmount)}
                    </p>
                  </div>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-[#E2E9E4]">
                  <div
                    className="h-full rounded-full bg-[#176B52] transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-xs text-[#6B7770]">
                  {progress}% funded by {campaign.donorCount} verified donor(s)
                </p>
              </div>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-5">
          <Card className="sticky top-24">
            {!activeDonation ? (
              <>
                <h2 className="text-lg font-semibold text-[#26352E]">Make an Online Donation</h2>
                <p className="mt-1 mb-4 text-xs text-[#6B7770]">
                  100% tracked via verified server-side gateway confirmation.
                </p>
                <DonationForm
                  onInitiate={(data) => {
                    const pending = donationService.initiatePendingDonation({
                      campaignId: campaign.id,
                      donorId: user?.id || 'usr-001',
                      ...data,
                    });
                    setActiveDonation(pending);
                  }}
                />
              </>
            ) : activeDonation.paymentStatus === 'PENDING' ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FDF5E6] text-[#9A6810]">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[#26352E]">
                      PENDING Payment Created
                    </h3>
                    <p className="text-xs text-[#6B7770]">
                      Ref: {activeDonation.paymentGatewayRef}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E2E9E4] bg-[#F7F9F7] p-4 text-sm space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-[#6B7770]">Amount</span>
                    <span className="font-bold text-[#26352E]">
                      {formatCurrency(activeDonation.amount)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B7770]">Status</span>
                    <Badge variant="amber">PENDING</Badge>
                  </div>
                </div>

                <div className="rounded-xl border border-[#C5E6D6] bg-[#E9F5EF]/60 p-3 text-xs text-[#176B52]">
                  <p className="flex items-start gap-2">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      Demo Third-Party Gateway Simulator: Choose a webhook outcome to verify BR-22
                      to BR-25. Campaign total increases <strong>only</strong> on verified SUCCESS.
                    </span>
                  </p>
                </div>

                <div className="space-y-2">
                  <Button
                    fullWidth
                    isLoading={verifying}
                    onClick={() => simulateGatewayOutcome('SUCCESS')}
                  >
                    Simulate Verified Payment SUCCESS
                  </Button>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={verifying}
                      onClick={() => simulateGatewayOutcome('CANCELLED')}
                    >
                      Simulate Cancel
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-[#DC4545]"
                      disabled={verifying}
                      onClick={() => simulateGatewayOutcome('FAILED')}
                    >
                      Simulate Failed
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4 py-2 text-center">
                <div
                  className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${
                    activeDonation.paymentStatus === 'SUCCESS'
                      ? 'bg-[#E9F5EF] text-[#176B52]'
                      : 'bg-[#FCEEEE] text-[#DC4545]'
                  }`}
                >
                  {activeDonation.paymentStatus === 'SUCCESS' ? (
                    <CheckCircle2 className="h-8 w-8" />
                  ) : (
                    <XCircle className="h-8 w-8" />
                  )}
                </div>
                <h3 className="text-xl font-bold text-[#26352E]">
                  {activeDonation.paymentStatus === 'SUCCESS'
                    ? 'Donation Verified!'
                    : `Payment ${activeDonation.paymentStatus}`}
                </h3>
                <Badge variant={getPaymentStatusBadgeVariant(activeDonation.paymentStatus)}>
                  {activeDonation.paymentStatus}
                </Badge>
                <p className="text-sm text-[#6B7770]">
                  {activeDonation.paymentStatus === 'SUCCESS'
                    ? `Receipt ${activeDonation.receiptNumber} issued. The campaign total has been updated.`
                    : 'No payment was verified. The campaign total remains unchanged.'}
                </p>
                <div className="flex flex-col gap-2 pt-2">
                  <Button onClick={() => navigate(ROUTES.MY_DONATIONS)}>
                    View Donation History
                  </Button>
                  <Button variant="outline" onClick={() => setActiveDonation(null)}>
                    Done
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};
