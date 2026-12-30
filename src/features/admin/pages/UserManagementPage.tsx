import React, { useState } from 'react';
import { PageHeader } from '../../../components/common/PageHeader';
import { Card } from '../../../components/ui/Card';
import { Table, type TableColumn } from '../../../components/ui/Table';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { adminService } from '../adminService';
import type { AdminUserRecord } from '../../../types/user.types';
import { formatDate } from '../../../utils/formatDate';

export const UserManagementPage: React.FC = () => {
  const [users, setUsers] = useState<AdminUserRecord[]>(() => adminService.getUsers());

  const handleToggle = (id: string) => {
    setUsers(adminService.toggleUserStatus(id));
  };

  const columns: TableColumn<AdminUserRecord>[] = [
    {
      key: 'name',
      header: 'User Name',
      render: (u) => (
        <div>
          <p className="font-semibold text-[#26352E]">{u.fullName}</p>
          <p className="text-xs text-[#6B7770]">{u.email}</p>
        </div>
      ),
    },
    {
      key: 'role',
      header: 'Account Type',
      render: (u) => (
        <Badge variant={u.role === 'ORGANIZATION' ? 'blue' : 'neutral'}>
          {u.role === 'ORGANIZATION' ? 'Organization' : 'Public User'}
        </Badge>
      ),
    },
    {
      key: 'date',
      header: 'Registration Date',
      render: (u) => <span className="text-xs text-[#6B7770]">{formatDate(u.registeredAt)}</span>,
    },
    {
      key: 'status',
      header: 'Account Status',
      render: (u) => (
        <Badge
          variant={
            u.status === 'ACTIVE'
              ? 'green'
              : u.status === 'SUSPENDED'
                ? 'red'
                : 'amber'
          }
          dot
        >
          {u.status}
        </Badge>
      ),
    },
    {
      key: 'action',
      header: 'Action',
      className: 'text-right',
      render: (u) => (
        <Button
          variant={u.status === 'SUSPENDED' ? 'secondary' : 'outline'}
          size="sm"
          onClick={() => handleToggle(u.id)}
        >
          {u.status === 'SUSPENDED' ? 'Reinstate' : 'Suspend'}
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="User Management"
        subtitle="Suspend or reinstate user accounts. Suspended users cannot submit new reports or applications (BR-18)."
      />
      <Card padding="none" className="overflow-hidden">
        <Table columns={columns} data={users} keyExtractor={(u) => u.id} />
      </Card>
    </div>
  );
};
