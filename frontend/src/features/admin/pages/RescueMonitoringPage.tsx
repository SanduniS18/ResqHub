import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '../../../components/common/PageHeader';
import { Card } from '../../../components/ui/Card';
import { Table, type TableColumn } from '../../../components/ui/Table';
import { Badge, getRescueStatusBadgeVariant } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { rescueService } from '../../rescue/rescueService';
import type { RescueCase } from '../../../types/rescue.types';
import { formatDate } from '../../../utils/formatDate';
import { getRescueDetailsPath } from '../../../routes/routePaths';

export const RescueMonitoringPage: React.FC = () => {
  const navigate = useNavigate();
  const cases = rescueService.getAllCases();

  const columns: TableColumn<RescueCase>[] = [
    {
      key: 'id',
      header: 'Case ID',
      render: (r) => <span className="font-semibold text-[#176B52]">{r.referenceCode}</span>,
    },
    { key: 'animal', header: 'Animal Type', render: (r) => r.animalType },
    { key: 'location', header: 'District', render: (r) => r.location.district },
    {
      key: 'org',
      header: 'Assigned Org',
      render: (r) => r.assignedOrganizationName || 'Unassigned',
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
      key: 'date',
      header: 'Reported Date',
      render: (r) => <span className="text-xs text-[#6B7770]">{formatDate(r.submittedAt)}</span>,
    },
    {
      key: 'action',
      header: 'Action',
      className: 'text-right',
      render: (r) => (
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate(getRescueDetailsPath(r.id))}
        >
          View Case
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Rescue Case Monitoring"
        subtitle="Platform-wide read and oversight view of all submitted rescue cases."
      />
      <Card padding="none" className="overflow-hidden">
        <Table columns={columns} data={cases} keyExtractor={(r) => r.id} />
      </Card>
    </div>
  );
};
