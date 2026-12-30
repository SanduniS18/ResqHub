import React from 'react';
import { Table, type TableColumn } from '../../../components/ui/Table';
import { Badge } from '../../../components/ui/Badge';
import type { ActivityLogEntry } from '../adminService';
import { formatDateTime } from '../../../utils/formatDate';

export const ActivityLogTable: React.FC<{ logs: ActivityLogEntry[] }> = ({ logs }) => {
  const columns: TableColumn<ActivityLogEntry>[] = [
    {
      key: 'action',
      header: 'Activity Description',
      render: (l) => <span className="font-medium text-[#26352E]">{l.action}</span>,
    },
    {
      key: 'actor',
      header: 'Actor',
      render: (l) => <span className="text-xs text-[#6B7770]">{l.actor}</span>,
    },
    {
      key: 'category',
      header: 'Category',
      render: (l) => <Badge variant="neutral">{l.category}</Badge>,
    },
    {
      key: 'time',
      header: 'Timestamp',
      render: (l) => <span className="text-xs text-[#6B7770]">{formatDateTime(l.timestamp)}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (l) => (
        <Badge
          variant={
            l.status === 'Completed' ? 'green' : l.status === 'Flagged' ? 'red' : 'amber'
          }
          dot
        >
          {l.status}
        </Badge>
      ),
    },
  ];

  return <Table columns={columns} data={logs} keyExtractor={(l) => l.id} />;
};
