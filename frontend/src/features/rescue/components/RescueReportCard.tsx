import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Badge, getRescueStatusBadgeVariant } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import type { RescueCase } from '../../../types/rescue.types';
import { formatDate } from '../../../utils/formatDate';
import { getRescueDetailsPath } from '../../../routes/routePaths';

export const RescueReportCard: React.FC<{ rescue: RescueCase }> = ({ rescue }) => {
  const navigate = useNavigate();

  return (
    <Card padding="none" hover className="overflow-hidden flex flex-col">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF3F0]">
        <img
          src={rescue.imageUrl}
          alt={`${rescue.animalType} reported in ${rescue.location.district}`}
          className="h-full w-full object-cover"
        />
        <div className="absolute left-3 top-3">
          <Badge variant={getRescueStatusBadgeVariant(rescue.status)} dot>
            {rescue.status}
          </Badge>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[#176B52]">{rescue.referenceCode}</span>
          <span className="text-[#6B7770]">{rescue.animalType}</span>
        </div>
        <h3 className="mt-1.5 text-base font-semibold text-[#26352E]">
          {rescue.observedCondition} {rescue.animalType}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-[#6B7770]">{rescue.description}</p>
        <div className="mt-3 space-y-1 text-xs text-[#6B7770]">
          <p className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#238B68]" />
            {rescue.location.town}, {rescue.location.district}
          </p>
          <p className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#238B68]" />
            Submitted {formatDate(rescue.submittedAt)}
          </p>
        </div>
        <div className="mt-4 pt-4 border-t border-[#E2E9E4]">
          <Button
            variant="outline"
            size="sm"
            fullWidth
            onClick={() => navigate(getRescueDetailsPath(rescue.id))}
          >
            View Details
          </Button>
        </div>
      </div>
    </Card>
  );
};
