import React from 'react';
import { MapPin } from 'lucide-react';
import { Table, type TableColumn } from '../../../components/ui/Table';
import { Badge, getRescueStatusBadgeVariant } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import type { RescueCase } from '../../../types/rescue.types';
import { formatDate } from '../../../utils/formatDate';

export interface OrganizationRescueTableProps {
  cases: RescueCase[];
  onAction: (rescue: RescueCase) => void;
  actionLabel?: (rescue: RescueCase) => string;
  actionDisabled?: boolean | ((rescue: RescueCase) => boolean);
}

export const OrganizationRescueTable: React.FC<OrganizationRescueTableProps> = ({
  cases,
  onAction,
  actionLabel = () => 'View Details',
  actionDisabled = false,
}) => {
  const isDisabled = (rescue: RescueCase) =>
    typeof actionDisabled === 'function' ? actionDisabled(rescue) : actionDisabled;
  const columns: TableColumn<RescueCase>[] = [
    {
      key: 'id',
      header: 'Case ID',
      render: (r) => <span className="font-semibold text-[#176B52]">{r.referenceCode}</span>,
    },
    {
      key: 'animal',
      header: 'Animal Type',
      render: (r) => (
        <div className="flex items-center gap-2.5">
          <img
            src={r.imageUrl}
            alt={r.animalType}
            className="h-9 w-9 rounded-lg object-cover border border-[#E2E9E4]"
          />
          <span className="font-medium">{r.animalType}</span>
        </div>
      ),
    },
    {
      key: 'location',
      header: 'Location',
      render: (r) => r.location.district,
    },
    {
      key: 'date',
      header: 'Reported Date',
      render: (r) => <span className="text-[#6B7770]">{formatDate(r.submittedAt)}</span>,
    },
    {
      key: 'status',
      header: 'Current Status',
      render: (r) => (
        <Badge variant={getRescueStatusBadgeVariant(r.status)} dot>
          {r.status}
        </Badge>
      ),
    },
    {
      key: 'action',
      header: 'Action',
      className: 'text-right',
      render: (r) => (
        <Button
          variant="outline"
          size="sm"
          disabled={isDisabled(r)}
          onClick={() => onAction(r)}
        >
          {actionLabel(r)}
        </Button>
      ),
    },
  ];

  return (
    <>
      <div className="hidden md:block">
        <Table columns={columns} data={cases} keyExtractor={(r) => r.id} />
      </div>
      {/* Mobile stacked cards per Organization Mobile UI Spec */}
      <div className="divide-y divide-[#E2E9E4] md:hidden">
        {cases.map((r) => (
          <div key={r.id} className="space-y-3 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-[#176B52]">{r.referenceCode}</span>
              <Badge variant={getRescueStatusBadgeVariant(r.status)} dot>
                {r.status}
              </Badge>
            </div>
            <div className="flex items-center gap-3">
              <img
                src={r.imageUrl}
                alt={r.animalType}
                className="h-12 w-12 rounded-xl object-cover"
              />
              <div className="text-xs text-[#6B7770] space-y-0.5">
                <p className="text-sm font-medium text-[#26352E]">{r.animalType}</p>
                <p className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#238B68]" />
                  {r.location.district} • {formatDate(r.submittedAt)}
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              fullWidth
              disabled={isDisabled(r)}
              onClick={() => onAction(r)}
            >
              {actionLabel(r)}
            </Button>
          </div>
        ))}
      </div>
    </>
  );
};
