import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Plus, Calendar, MapPin, Users, Bell } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Badge, getApplicationStatusBadgeVariant } from '../../../components/ui/Badge';
import { OrganizationStats } from '../components/OrganizationStats';
import { OrganizationRescueTable } from '../components/OrganizationRescueTable';
import { AnimalManagementCard } from '../components/AnimalManagementCard';
import { useAuth } from '../../../hooks/useAuth';
import { rescueService } from '../../rescue/rescueService';
import { adoptionService } from '../../adoption/adoptionService';
import { volunteerService } from '../../volunteer/volunteerService';
import { donationService } from '../../donations/donationService';
import { calculateProgressPercentage, formatCurrency } from '../../../utils/formatCurrency';
import { formatDate } from '../../../utils/formatDate';
import { ROUTES } from '../../../routes/routePaths';

export const OrganizationDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const orgName = user?.organizationName || 'Human Society – UOK';
  const rescues = rescueService.getAllCases();
  const applications = adoptionService.getAllApplications();
  const animals = adoptionService.getAllAnimals().slice(0, 3);
  const events = volunteerService.getEvents().slice(0, 2);
  const campaigns = donationService.getVerifiedCampaigns().slice(0, 2);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-2xl border border-[#C5E6D6] bg-[#E9F5EF] p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#26352E] sm:text-[28px]">
              Good morning, {orgName}
            </h1>
            <p className="mt-1 text-sm text-[#495750]">
              Here is an overview of your organization&apos;s activities and ongoing work.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Button
              leftIcon={<Plus className="h-4 w-4" />}
              onClick={() => navigate(ROUTES.ORG_RESCUE_CASES)}
            >
              Manage Cases
            </Button>
            <Button
              variant="outline"
              leftIcon={<Plus className="h-4 w-4" />}
              onClick={() => navigate(ROUTES.ORG_ANIMALS)}
            >
              Add Animal
            </Button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <OrganizationStats />

      {/* Recent Rescue Cases */}
      <Card padding="none" className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#E2E9E4] px-5 py-4">
          <h3 className="text-base font-semibold text-[#26352E]">Recent Rescue Cases</h3>
          <Link
            to={ROUTES.ORG_RESCUE_CASES}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#176B52] hover:underline"
          >
            View All Cases <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <OrganizationRescueTable
          cases={rescues}
          onAction={() => navigate(ROUTES.ORG_RESCUE_CASES)}
        />
      </Card>

      {/* Applications + Activity Feed */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between border-b border-[#E2E9E4] pb-3.5">
            <h3 className="text-base font-semibold text-[#26352E]">Recent Adoption Applications</h3>
            <Link
              to={ROUTES.ORG_ADOPTION_APPLICATIONS}
              className="text-xs font-semibold text-[#176B52] hover:underline"
            >
              View All Applications
            </Link>
          </div>
          <div className="mt-4 divide-y divide-[#E2E9E4]">
            {applications.slice(0, 3).map((app) => (
              <div
                key={app.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div>
                  <p className="text-sm font-semibold text-[#26352E]">{app.applicantName}</p>
                  <p className="text-xs text-[#6B7770]">
                    Applying for <strong className="text-[#26352E]">{app.animalName}</strong> •{' '}
                    {formatDate(app.submittedAt)}
                  </p>
                </div>
                <div className="flex items-center gap-2.5">
                  <Badge variant={getApplicationStatusBadgeVariant(app.status)}>
                    {app.status}
                  </Badge>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate(ROUTES.ORG_ADOPTION_APPLICATIONS)}
                  >
                    Review
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between border-b border-[#E2E9E4] pb-3.5">
            <h3 className="text-base font-semibold text-[#26352E]">Recent Activity</h3>
            <Bell className="h-4 w-4 text-[#176B52]" />
          </div>
          <ul className="mt-4 space-y-3 text-xs text-[#495750]">
            {[
              'A new rescue report has been submitted in Gampaha.',
              'A new adoption application requires review for Milo.',
              'A volunteer registered for the Campus Vaccination Drive.',
              'A verified donation of LKR 2,500 was recorded.',
            ].map((text) => (
              <li key={text} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#238B68]" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Animals Under Care */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-[#26352E]">Animals Under Care</h3>
          <Link
            to={ROUTES.ORG_ANIMALS}
            className="text-xs font-semibold text-[#176B52] hover:underline"
          >
            All Animals
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {animals.map((a) => (
            <AnimalManagementCard
              key={a.id}
              animal={a}
              onEdit={() => navigate(ROUTES.ORG_ANIMALS)}
            />
          ))}
        </div>
      </div>

      {/* Volunteer Events & Donation Campaigns Preview */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <div className="flex items-center justify-between border-b border-[#E2E9E4] pb-3.5">
            <h3 className="text-base font-semibold text-[#26352E]">Upcoming Volunteer Events</h3>
            <Link
              to={ROUTES.ORG_VOLUNTEERS}
              className="text-xs font-semibold text-[#176B52] hover:underline"
            >
              Manage Events
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {events.map((evt) => (
              <div
                key={evt.id}
                className="flex gap-3 rounded-xl border border-[#E2E9E4] bg-[#F7F9F7]/60 p-3"
              >
                <img
                  src={evt.imageUrl}
                  alt={evt.title}
                  className="h-16 w-20 rounded-lg object-cover shrink-0"
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="truncate text-sm font-semibold text-[#26352E]">{evt.title}</p>
                  <p className="flex items-center gap-1.5 text-xs text-[#6B7770]">
                    <Calendar className="h-3.5 w-3.5 text-[#238B68]" /> {formatDate(evt.date)}
                  </p>
                  <p className="flex items-center gap-3 text-[11px] text-[#6B7770]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {evt.district}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3 w-3" /> {evt.registeredCount}/{evt.capacity}
                    </span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between border-b border-[#E2E9E4] pb-3.5">
            <h3 className="text-base font-semibold text-[#26352E]">Donation Campaigns</h3>
            <Link
              to={ROUTES.ORG_CAMPAIGNS}
              className="text-xs font-semibold text-[#176B52] hover:underline"
            >
              Manage Campaigns
            </Link>
          </div>
          <div className="mt-4 space-y-4">
            {campaigns.map((cmp) => {
              const pct = calculateProgressPercentage(cmp.receivedAmount, cmp.targetAmount);
              return (
                <div
                  key={cmp.id}
                  className="space-y-2 rounded-xl border border-[#E2E9E4] bg-[#F7F9F7]/60 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-semibold text-[#26352E]">{cmp.title}</p>
                    <Badge variant="green">{cmp.status}</Badge>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#E2E9E4]">
                    <div
                      className="h-full rounded-full bg-[#176B52]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-[#6B7770]">
                    <span>
                      Received:{' '}
                      <strong className="text-[#176B52]">
                        {formatCurrency(cmp.receivedAmount)}
                      </strong>
                    </span>
                    <span>Target: {formatCurrency(cmp.targetAmount)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
};
