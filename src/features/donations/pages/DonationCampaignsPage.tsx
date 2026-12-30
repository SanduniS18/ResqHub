import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { PageHeader } from '../../../components/common/PageHeader';
import { Button } from '../../../components/ui/Button';
import { CampaignCard } from '../components/CampaignCard';
import { donationService } from '../donationService';
import { ROUTES } from '../../../routes/routePaths';

export const DonationCampaignsPage: React.FC = () => {
  const navigate = useNavigate();
  const campaigns = donationService.getVerifiedCampaigns();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Donation Campaigns"
        subtitle="Support transparent, administrator-verified animal welfare campaigns across Sri Lanka."
        actions={
          <Button variant="outline" onClick={() => navigate(ROUTES.MY_DONATIONS)}>
            My Donation History
          </Button>
        }
      />

      <div className="flex items-start gap-3 rounded-2xl border border-[#C5E6D6] bg-[#E9F5EF]/70 p-4 text-sm text-[#176B52]">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />
        <p>
          Only campaigns belonging to verified organizations are displayed (BR-06, BR-20). Received
          totals reflect only server-verified successful gateway transactions.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {campaigns.map((campaign) => (
          <CampaignCard key={campaign.id} campaign={campaign} />
        ))}
      </div>
    </div>
  );
};
