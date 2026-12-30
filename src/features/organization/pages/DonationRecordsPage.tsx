import React from 'react';
import { PageHeader } from '../../../components/common/PageHeader';
import { Card } from '../../../components/ui/Card';
import { Table, type TableColumn } from '../../../components/ui/Table';
import { Badge, getPaymentStatusBadgeVariant } from '../../../components/ui/Badge';
import { donationService } from '../../donations/donationService';
import type { DonationRecord } from '../../../types/donation.types';
import { formatCurrency } from '../../../utils/formatCurrency';
import { formatDateTime } from '../../../utils/formatDate';

export const DonationRecordsPage: React.FC = () => {
  const donations = donationService.getAllDonations();
  const verifiedTotal = donations
    .filter((d) => d.paymentStatus === 'SUCCESS')
    .reduce((acc, d) => acc + d.amount, 0);

  const columns: TableColumn<DonationRecord>[] = [
    {
      key: 'ref',
      header: 'Receipt / Ref',
      render: (d) => <span className="font-semibold text-[#176B52]">{d.receiptNumber || d.paymentGatewayRef}</span>,
    },
    {
      key: 'donor',
      header: 'Donor',
      render: (d) => (d.isAnonymous ? 'Anonymous Donor' : d.donorName),
    },
    {
      key: 'campaign',
      header: 'Campaign',
      render: (d) => d.campaignTitle,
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
      header: 'Status',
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
        title="Donation Records"
        subtitle="Only verified SUCCESS transactions count toward received totals."
        badge={<Badge variant="green">Verified Total: {formatCurrency(verifiedTotal)}</Badge>}
      />
      <Card padding="none" className="overflow-hidden">
        <Table columns={columns} data={donations} keyExtractor={(d) => d.id} />
      </Card>
    </div>
  );
};
