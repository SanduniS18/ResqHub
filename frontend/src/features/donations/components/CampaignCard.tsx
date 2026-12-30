import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BadgeCheck, Users } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import type { DonationCampaign } from '../../../types/donation.types';
import { calculateProgressPercentage, formatCurrency } from '../../../utils/formatCurrency';
import { getCampaignDetailsPath } from '../../../routes/routePaths';

export const CampaignCard: React.FC<{ campaign: DonationCampaign }> = ({ campaign }) => {
  const navigate = useNavigate();
  const progress = calculateProgressPercentage(campaign.receivedAmount, campaign.targetAmount);

  return (
    <Card padding="none" hover className="overflow-hidden flex flex-col">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EEF3F0]">
        <img
          src={campaign.imageUrl}
          alt={campaign.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute left-3 top-3">
          <Badge variant="green">{campaign.category}</Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#176B52]">
          <BadgeCheck className="h-3.5 w-3.5 text-[#238B68]" />
          {campaign.organizationName} (Verified)
        </span>

        <h3 className="mt-1.5 text-base font-semibold text-[#26352E]">{campaign.title}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-[#6B7770]">{campaign.description}</p>

        <div className="mt-4 space-y-2">
          <div className="flex items-end justify-between text-xs">
            <div>
              <p className="text-[#6B7770]">Verified Received</p>
              <p className="text-sm font-bold text-[#176B52]">
                {formatCurrency(campaign.receivedAmount)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[#6B7770]">Target</p>
              <p className="text-sm font-semibold text-[#26352E]">
                {formatCurrency(campaign.targetAmount)}
              </p>
            </div>
          </div>

          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E9F5EF]">
            <div
              className="h-full rounded-full bg-[#176B52] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] text-[#6B7770]">
            <span>{progress}% funded</span>
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5 text-[#238B68]" />
              {campaign.donorCount} donors
            </span>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-[#E2E9E4]">
          <Button
            size="sm"
            fullWidth
            onClick={() => navigate(getCampaignDetailsPath(campaign.id))}
          >
            Support Campaign
          </Button>
        </div>
      </div>
    </Card>
  );
};
