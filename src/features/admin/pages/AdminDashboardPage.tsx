import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from 'recharts';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Badge, getRescueStatusBadgeVariant } from '../../../components/ui/Badge';
import { Table, type TableColumn } from '../../../components/ui/Table';
import { AdminStats } from '../components/AdminStats';
import { VerificationTable } from '../components/VerificationTable';
import { ActivityLogTable } from '../components/ActivityLogTable';
import { organizationService } from '../../organization/organizationService';
import { rescueService } from '../../rescue/rescueService';
import { adminService } from '../adminService';
import { formatDate } from '../../../utils/formatDate';
import type { RescueCase } from '../../../types/rescue.types';
import { ROUTES } from '../../../routes/routePaths';

const registrationTrendData = [
  { month: 'Jul', users: 180 },
  { month: 'Aug', users: 340 },
  { month: 'Sep', users: 510 },
  { month: 'Oct', users: 740 },
  { month: 'Nov', users: 980 },
  { month: 'Dec', users: 1250 },
];

const rescueByStatusData = [
  { status: 'Reported', count: 84 },
  { status: 'Assigned', count: 62 },
  { status: 'Treatment', count: 56 },
  { status: 'Recovered', count: 78 },
  { status: 'Adoptable', count: 48 },
  { status: 'Adopted', count: 92 },
];

export const AdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const pendingOrgs = organizationService
    .getAllOrganizations()
    .filter((o) => o.verificationStatus === 'PENDING');
  const rescues = rescueService.getAllCases();
  const aiQueue = adminService.getAIReviewQueue();
  const logs = adminService.getActivityLogs();

  const rescueColumns: TableColumn<RescueCase>[] = [
    {
      key: 'id',
      header: 'Case ID',
      render: (r) => <span className="font-semibold text-[#176B52]">{r.referenceCode}</span>,
    },
    { key: 'animal', header: 'Animal', render: (r) => r.animalType },
    { key: 'location', header: 'Location', render: (r) => r.location.district },
    {
      key: 'org',
      header: 'Assigned Org',
      render: (r) => r.assignedOrganizationName || 'Unassigned',
    },
    {
      key: 'status',
      header: 'Status',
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
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-2xl border border-[#C5E6D6] bg-[#E9F5EF] p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#26352E] sm:text-[28px]">
              Welcome back, Administrator
            </h1>
            <p className="mt-1 text-sm text-[#495750]">
              Monitor platform activities and manage animal welfare operations from one place.
            </p>
          </div>
          <Button
            leftIcon={<ShieldCheck className="h-4 w-4" />}
            onClick={() => navigate(ROUTES.ADMIN_VERIFICATION)}
          >
            Review Pending Organizations
          </Button>
        </div>
      </div>

      {/* Six Platform Statistics */}
      <AdminStats />

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <div className="mb-4">
            <h3 className="text-base font-semibold text-[#26352E]">User Registration Trend</h3>
            <p className="text-xs text-[#6B7770]">Demonstration growth metrics (Jul – Dec 2026)</p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={registrationTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E9E4" />
                <XAxis dataKey="month" tick={{ fill: '#6B7770', fontSize: 12 }} />
                <YAxis tick={{ fill: '#6B7770', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E2E9E4',
                    fontSize: '12px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="users"
                  stroke="#176B52"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#176B52' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <div className="mb-4">
            <h3 className="text-base font-semibold text-[#26352E]">Rescue Reports by Status</h3>
            <p className="text-xs text-[#6B7770]">Distribution across the 6-stage rescue workflow</p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={rescueByStatusData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E9E4" />
                <XAxis dataKey="status" tick={{ fill: '#6B7770', fontSize: 11 }} />
                <YAxis tick={{ fill: '#6B7770', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E2E9E4',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" fill="#238B68" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Pending Organization Verifications */}
      <Card padding="none" className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#E2E9E4] px-5 py-4">
          <div>
            <h3 className="text-base font-semibold text-[#26352E]">
              Pending Organization Verifications
            </h3>
            <p className="text-xs text-[#6B7770]">Approve or request corrections before granting privileges</p>
          </div>
          <Link
            to={ROUTES.ADMIN_VERIFICATION}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#176B52] hover:underline"
          >
            View All <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <VerificationTable
          organizations={pendingOrgs}
          onReview={() => navigate(ROUTES.ADMIN_VERIFICATION)}
        />
      </Card>

      {/* AI Validation Review Queue Preview */}
      <Card>
        <div className="flex items-center justify-between border-b border-[#E2E9E4] pb-3.5">
          <div>
            <h3 className="text-base font-semibold text-[#26352E]">AI Validation Review Queue</h3>
            <p className="text-xs text-[#6B7770]">
              Animal-presence checks only — no veterinary diagnosis or disease detection
            </p>
          </div>
          <Link
            to={ROUTES.ADMIN_AI_REVIEW}
            className="text-xs font-semibold text-[#176B52] hover:underline"
          >
            Open Queue
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {aiQueue.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 rounded-xl border border-[#E2E9E4] bg-[#F7F9F7]/70 p-3"
            >
              <img
                src={item.imageUrl}
                alt={item.referenceCode}
                className="h-14 w-14 rounded-lg object-cover shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#176B52]">{item.referenceCode}</p>
                <p className="text-xs text-[#6B7770]">Confidence: {item.confidenceScore}%</p>
                <div className="mt-1">
                  <Badge variant={item.reviewStatus === 'Pending' ? 'amber' : 'green'}>
                    {item.aiResult}
                  </Badge>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Rescue Activities */}
      <Card padding="none" className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#E2E9E4] px-5 py-4">
          <h3 className="text-base font-semibold text-[#26352E]">Recent Rescue Activities</h3>
          <Link
            to={ROUTES.ADMIN_RESCUES}
            className="text-xs font-semibold text-[#176B52] hover:underline"
          >
            Monitor All
          </Link>
        </div>
        <Table columns={rescueColumns} data={rescues} keyExtractor={(r) => r.id} />
      </Card>

      {/* Recent System Activity */}
      <Card padding="none" className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#E2E9E4] px-5 py-4">
          <h3 className="text-base font-semibold text-[#26352E]">Recent System Activity</h3>
          <Link
            to={ROUTES.ADMIN_ACTIVITY_LOGS}
            className="text-xs font-semibold text-[#176B52] hover:underline"
          >
            Full Log
          </Link>
        </div>
        <ActivityLogTable logs={logs.slice(0, 5)} />
      </Card>
    </div>
  );
};
