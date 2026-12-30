import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import { PageHeader } from '../../../components/common/PageHeader';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Select } from '../../../components/ui/Select';
import { EmptyState } from '../../../components/common/EmptyState';
import { RescueReportCard } from '../components/RescueReportCard';
import { rescueService } from '../rescueService';
import { useAuth } from '../../../hooks/useAuth';
import { RESCUE_STATUS_FLOW } from '../../../utils/constants';
import { ROUTES } from '../../../routes/routePaths';

export const MyReportsPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Public users strictly see only their own submitted reports
  const allCases = isAuthenticated
    ? user?.role === 'ADMIN' || user?.role === 'ORGANIZATION'
      ? rescueService.getAllCases()
      : rescueService.getMyCases(user?.id)
    : [];

  const filtered = useMemo(() => {
    return allCases.filter((item) => {
      const matchesStatus = statusFilter === 'ALL' || item.status === statusFilter;
      const q = search.toLowerCase().trim();
      const matchesQuery =
        !q ||
        item.referenceCode.toLowerCase().includes(q) ||
        item.location.district.toLowerCase().includes(q) ||
        item.animalType.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [allCases, search, statusFilter]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Rescue Reports"
        subtitle="Track submitted rescue cases across Sri Lanka through their complete lifecycle."
        actions={
          <Button
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={() => navigate(ROUTES.REPORT_ANIMAL)}
          >
            Report an Animal
          </Button>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex-1">
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by reference ID, animal type, or district..."
            leftIcon={<Search className="h-4 w-4" />}
          />
        </div>
        <div className="w-full sm:w-56">
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={[
              { label: 'All Statuses', value: 'ALL' },
              ...RESCUE_STATUS_FLOW.map((s) => ({ label: s, value: s })),
            ]}
          />
        </div>
      </div>

      {!isAuthenticated ? (
        <EmptyState
          title="Sign in to view your rescue reports"
          description="For privacy and security, public users can only access their own submitted rescue reports."
          actionLabel="Sign In"
          onAction={() => navigate(ROUTES.LOGIN)}
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No rescue reports found"
          description="You haven't submitted a matching rescue report yet. Report an animal in need to start tracking."
          actionLabel="Report an Animal"
          onAction={() => navigate(ROUTES.REPORT_ANIMAL)}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((rescue) => (
            <RescueReportCard key={rescue.id} rescue={rescue} />
          ))}
        </div>
      )}
    </div>
  );
};
