import React from 'react';
import { FileText } from 'lucide-react';
import { Table, type TableColumn } from '../../../components/ui/Table';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import type { Organization } from '../../../types/organization.types';
import { formatDate } from '../../../utils/formatDate';

export interface VerificationTableProps {
  organizations: Organization[];
  onReview: (org: Organization) => void;
}

export const VerificationTable: React.FC<VerificationTableProps> = ({
  organizations,
  onReview,
}) => {
  const columns: TableColumn<Organization>[] = [
    {
      key: 'name',
      header: 'Organization Name',
      render: (o) => (
        <div>
          <p className="font-semibold text-[#26352E]">{o.name}</p>
          <p className="text-xs text-[#6B7770]">{o.district} District</p>
        </div>
      ),
    },
    {
      key: 'date',
      header: 'Registration Date',
      render: (o) => <span className="text-xs text-[#6B7770]">{formatDate(o.registeredAt)}</span>,
    },
    {
      key: 'docs',
      header: 'Submitted Documents',
      render: (o) => (
        <span className="inline-flex items-center gap-1.5 text-xs text-[#495750]">
          <FileText className="h-3.5 w-3.5 text-[#176B52]" />
          {o.documents.length} file(s)
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Verification Status',
      render: (o) => (
        <Badge
          variant={
            o.verificationStatus === 'VERIFIED'
              ? 'green'
              : o.verificationStatus === 'REJECTED'
                ? 'red'
                : 'amber'
          }
          dot
        >
          {o.verificationStatus}
        </Badge>
      ),
    },
    {
      key: 'action',
      header: 'Action',
      className: 'text-right',
      render: (o) => (
        <Button variant="outline" size="sm" onClick={() => onReview(o)}>
          Review
        </Button>
      ),
    },
  ];

  return <Table columns={columns} data={organizations} keyExtractor={(o) => o.id} />;
};
