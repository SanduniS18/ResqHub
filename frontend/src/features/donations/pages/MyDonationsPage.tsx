import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { PageHeader } from '../../../components/common/PageHeader';
import { Card } from '../../../components/ui/Card';
import { Table, type TableColumn } from '../../../components/ui/Table';
import { Badge, getPaymentStatusBadgeVariant } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { EmptyState } from '../../../components/common/EmptyState';
import { donationService } from '../donationService';
import type { DonationRecord } from '../../../types/donation.types';
import { formatCurrency } from '../../../utils/formatCurrency';
import { formatDateTime } from '../../../utils/formatDate';
import { ROUTES } from '../../../routes/routePaths';

export const MyDonationsPage: React.FC = () => {
  const navigate = useNavigate();
  const donations = donationService.getMyDonations();
  const verifiedTotal = donations
    .filter((d) => d.paymentStatus === 'SUCCESS')
    .reduce((acc, d) => acc + d.amount, 0);

  const columns: TableColumn<DonationRecord>[] = [
    {
      key: 'receipt',
      header: 'Receipt / Ref',
      render: (d) => (
        <span className="font-semibold text-[#176B52]">
          {d.receiptNumber || d.paymentGatewayRef || '—'}
        </span>
      ),
    },
    {
      key: 'campaign',
      header: 'Campaign',
      render: (d) => (
        <div>
          <p className="font-medium text-[#26352E]">{d.campaignTitle}</p>
          <p className="text-xs text-[#6B7770]">{d.organizationName}</p>
        </div>
      ),
    },
    {
      key: 'amount',
      header: 'Amount',
      render: (d) => <span className="font-semibold">{formatCurrency(d.amount)}</span>,
    },
    {
      key: 'date',
      header: 'Date',
      render: (d) => <span className="text-xs text-[#6B7770]">{formatDateTime(d.createdAt)}</span>,
    },
    {
      key: 'status',
      header: 'Payment Status',
      render: (d) => (
        <Badge variant={getPaymentStatusBadgeVariant(d.paymentStatus)} dot>
          {d.paymentStatus}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Donation History"
        subtitle="Track your pending, verified successful, and cancelled donation transactions."
        actions={
          <Button onClick={() => navigate(ROUTES.DONATION_CAMPAIGNS)}>
            Support a Campaign
          </Button>
        }
      />

      <Card className="flex flex-wrap items-center justify-between gap-4 border-[#C5E6D6] bg-[#E9F5EF]/70">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#176B52] text-white">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-medium text-[#495750]">Total Verified Donations</p>
            <p className="text-2xl font-bold text-[#176B52]">{formatCurrency(verifiedTotal)}</p>
          </div>
        </div>
        <p className="text-xs text-[#495750]">
          Pending or failed payments are excluded from totals until server-side verification.
        </p>
      </Card>

      <Card padding="none" className="overflow-hidden">
        {donations.length === 0 ? (
          <div className="p-6">
            <EmptyState
              title="No donations yet"
              description="When you support a verified animal welfare campaign, your receipts will appear here."
              actionLabel="Explore Campaigns"
              onAction={() => navigate(ROUTES.DONATION_CAMPAIGNS)}
            />
          </div>
        ) : (
          <Table columns={columns} data={donations} keyExtractor={(d) => d.id} />
        )}
      </Card>
    </div>
  );
};
