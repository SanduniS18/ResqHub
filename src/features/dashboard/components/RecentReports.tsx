import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Table, type TableColumn } from '../../../components/ui/Table';
import { Badge, getRescueStatusBadgeVariant } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { EmptyState } from '../../../components/common/EmptyState';
import type { RescueCase } from '../../../types/rescue.types';
import { formatDate } from '../../../utils/formatDate';
import { ROUTES, getRescueDetailsPath } from '../../../routes/routePaths';

export const RecentReports: React.FC<{ reports: RescueCase[] }> = ({ reports }) => {
  const navigate = useNavigate();

  const columns: TableColumn<RescueCase>[] = [
    {
      key: 'id',
      header: 'Report ID',
      render: (r) => <span className="font-semibold text-[#176B52]">{r.referenceCode}</span>,
    },
    {
      key: 'animal',
      header: 'Animal',
      render: (r) => r.animalType,
    },
    {
      key: 'location',
      header: 'Location',
      render: (r) => r.location.district,
    },
    {
      key: 'date',
      header: 'Submitted Date',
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
          onClick={() => navigate(getRescueDetailsPath(r.id))}
        >
          View Details
        </Button>
      ),
    },
  ];

  return (
    <Card padding="none" className="overflow-hidden">
      <div className="flex items-center justify-between border-b border-[#E2E9E4] px-5 py-4 sm:px-6">
        <div>
          <h3 className="text-base font-semibold text-[#26352E]">My Recent Rescue Reports</h3>
          <p className="text-xs text-[#6B7770]">Track status updates from verified organizations</p>
        </div>
        <Link
          to={ROUTES.MY_REPORTS}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#176B52] hover:underline"
        >
          View All <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {reports.length === 0 ? (
        <div className="p-6">
          <EmptyState
            title="You haven't submitted any rescue reports yet."
            description="When you spot an animal needing assistance, submit a photo report so verified organizations can respond."
            actionLabel="Report an Animal"
            onAction={() => navigate(ROUTES.REPORT_ANIMAL)}
          />
        </div>
      ) : (
        <>
          <div className="hidden md:block">
            <Table columns={columns} data={reports.slice(0, 3)} keyExtractor={(r) => r.id} />
          </div>
          {/* Mobile stacked cards */}
          <div className="divide-y divide-[#E2E9E4] md:hidden">
            {reports.slice(0, 3).map((r) => (
              <div key={r.id} className="p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#176B52]">{r.referenceCode}</span>
                  <Badge variant={getRescueStatusBadgeVariant(r.status)} dot>
                    {r.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-xs text-[#6B7770]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#238B68]" />
                    {r.animalType} • {r.location.district}
                  </span>
                  <span>{formatDate(r.submittedAt)}</span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  fullWidth
                  onClick={() => navigate(getRescueDetailsPath(r.id))}
                >
                  View Details
                </Button>
              </div>
            ))}
          </div>
        </>
      )}
    </Card>
  );
};
