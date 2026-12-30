import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PawPrint, Heart, Users, HandHeart, ArrowRight } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Badge, getPaymentStatusBadgeVariant } from '../../../components/ui/Badge';
import { UserStats } from '../components/UserStats';
import { RecentReports } from '../components/RecentReports';
import { RecentActivities } from '../components/RecentActivities';
import { useAuth } from '../../../hooks/useAuth';
import { rescueService } from '../../rescue/rescueService';
import { adoptionService } from '../../adoption/adoptionService';
import { volunteerService } from '../../volunteer/volunteerService';
import { donationService } from '../../donations/donationService';
import { formatCurrency } from '../../../utils/formatCurrency';
import { ROUTES } from '../../../routes/routePaths';

export const UserDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const firstName = user?.fullName?.split(' ')[0] || 'Sanduni';
  const myReports = rescueService.getMyCases(user?.id);
  const myApplications = adoptionService.getMyApplications(user?.id);
  const myVolunteer = volunteerService.getMyRegistrations();
  const myDonations = donationService.getMyDonations();

  const successfulDonations = myDonations.filter((d) => d.paymentStatus === 'SUCCESS');
  const totalSuccessfulAmount = successfulDonations.reduce((acc, d) => acc + d.amount, 0);
  const latestDonation = myDonations[0];

  const quickActions = [
    {
      title: 'Report an Animal',
      description: 'Help an animal that needs assistance.',
      cta: 'Submit Report',
      icon: PawPrint,
      to: ROUTES.REPORT_ANIMAL,
    },
    {
      title: 'Adopt an Animal',
      description: 'Explore animals waiting for a home.',
      cta: 'Explore Animals',
      icon: Heart,
      to: ROUTES.ADOPTION_LIST,
    },
    {
      title: 'Become a Volunteer',
      description: 'Join animal welfare activities.',
      cta: 'Find Events',
      icon: Users,
      to: ROUTES.VOLUNTEER_EVENTS,
    },
    {
      title: 'Support a Campaign',
      description: 'Contribute to animal welfare initiatives.',
      cta: 'Donate Now',
      icon: HandHeart,
      to: ROUTES.DONATION_CAMPAIGNS,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-[#C5E6D6] bg-[#E9F5EF] p-6 sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <h1 className="text-2xl font-bold tracking-tight text-[#26352E] sm:text-[28px]">
              Welcome back, {firstName}!
            </h1>
            <p className="max-w-xl text-sm text-[#495750]">
              Your actions make a difference in the lives of animals. Here&apos;s an overview of
              your activity.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Button
              leftIcon={<PawPrint className="h-4 w-4" />}
              onClick={() => navigate(ROUTES.REPORT_ANIMAL)}
            >
              Report an Animal
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate(ROUTES.ADOPTION_LIST)}
            >
              Explore Adoption
            </Button>
          </div>
        </div>
      </div>

      {/* Overview Stat Cards */}
      <UserStats
        reportsCount={myReports.length}
        applicationsCount={myApplications.length}
        volunteerCount={myVolunteer.length}
        totalDonated={formatCurrency(totalSuccessfulAmount)}
      />

      {/* Recent Rescue Reports */}
      <RecentReports reports={myReports} />

      {/* Adoption & Volunteer Cards */}
      <RecentActivities
        applications={myApplications}
        volunteerRegistrations={myVolunteer}
      />

      {/* Donation Summary + Quick Actions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-[#E2E9E4] pb-3.5">
              <h3 className="text-base font-semibold text-[#26352E]">My Donations</h3>
              <HandHeart className="h-5 w-5 text-[#176B52]" />
            </div>
            <div className="mt-4 space-y-3">
              <div>
                <p className="text-xs text-[#6B7770]">Total Successful Donations</p>
                <p className="text-2xl font-bold text-[#176B52]">
                  {formatCurrency(totalSuccessfulAmount)}
                </p>
                <p className="text-xs text-[#738078]">
                  {successfulDonations.length} verified donation(s)
                </p>
              </div>
              {latestDonation && (
                <div className="rounded-xl border border-[#E2E9E4] bg-[#F7F9F7] p-3 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#26352E]">Most Recent</span>
                    <Badge variant={getPaymentStatusBadgeVariant(latestDonation.paymentStatus)}>
                      {latestDonation.paymentStatus}
                    </Badge>
                  </div>
                  <p className="mt-1 truncate text-[#495750]">{latestDonation.campaignTitle}</p>
                  <p className="mt-0.5 font-semibold text-[#26352E]">
                    {formatCurrency(latestDonation.amount)}
                  </p>
                </div>
              )}
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            fullWidth
            className="mt-5"
            onClick={() => navigate(ROUTES.MY_DONATIONS)}
          >
            View Donation History
          </Button>
        </Card>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-2">
          {quickActions.map(({ title, description, cta, icon: Icon, to }) => (
            <Card key={title} hover className="flex flex-col justify-between bg-white">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E9F5EF] text-[#176B52]">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h4 className="text-sm font-semibold text-[#26352E]">{title}</h4>
                  <p className="mt-0.5 text-xs text-[#6B7770]">{description}</p>
                </div>
              </div>
              <Button
                variant="secondary"
                size="sm"
                className="mt-4 self-start"
                rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                onClick={() => navigate(to)}
              >
                {cta}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
