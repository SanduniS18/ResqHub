import React from 'react';
import { PageHeader } from '../../../components/common/PageHeader';
import { Card } from '../../../components/ui/Card';
import { ActivityLogTable } from '../components/ActivityLogTable';
import { adminService } from '../adminService';

export const ActivityLogsPage: React.FC = () => {
  const logs = adminService.getActivityLogs();
  return (
    <div className="space-y-6">
      <PageHeader
        title="System Activity Logs"
        subtitle="Audit trail of verification, rescue, AI review, and moderation events."
      />
      <Card padding="none" className="overflow-hidden">
        <ActivityLogTable logs={logs} />
      </Card>
    </div>
  );
};
