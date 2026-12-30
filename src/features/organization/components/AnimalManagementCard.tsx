import React from 'react';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import type { Animal } from '../../../types/animal.types';

export interface AnimalManagementCardProps {
  animal: Animal;
  onEdit?: (animal: Animal) => void;
  onToggleListing?: (animal: Animal) => void;
}

export const AnimalManagementCard: React.FC<AnimalManagementCardProps> = ({
  animal,
  onEdit,
  onToggleListing,
}) => {
  const statusVariant =
    animal.careStatus === 'Available for Adoption' || animal.careStatus === 'Ready for Adoption'
      ? 'green'
      : animal.careStatus === 'Under Treatment'
        ? 'amber'
        : 'neutral';

  return (
    <Card padding="none" className="overflow-hidden flex flex-col">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF3F0]">
        <img src={animal.imageUrl} alt={animal.name} className="h-full w-full object-cover" />
        <div className="absolute left-3 top-3">
          <Badge variant={statusVariant} dot>
            {animal.careStatus}
          </Badge>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base font-semibold text-[#26352E]">{animal.name}</h3>
        <p className="text-xs text-[#6B7770]">
          {animal.species} • {animal.age || 'Age unknown'} • {animal.district}
        </p>
        <div className="mt-4 flex flex-wrap gap-2 pt-3 border-t border-[#E2E9E4]">
          {onEdit && (
            <Button variant="outline" size="sm" className="flex-1" onClick={() => onEdit(animal)}>
              View Profile
            </Button>
          )}
          {onToggleListing && (
            <Button
              variant={animal.isPublicListing ? 'secondary' : 'primary'}
              size="sm"
              className="flex-1"
              onClick={() => onToggleListing(animal)}
            >
              {animal.isPublicListing ? 'Unpublish' : 'List for Adoption'}
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
};
