import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BadgeCheck, MapPin, ShieldCheck } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import type { Animal } from '../../../types/animal.types';
import { getAnimalDetailsPath } from '../../../routes/routePaths';

export const AnimalCard: React.FC<{ animal: Animal }> = ({ animal }) => {
  const navigate = useNavigate();

  return (
    <Card padding="none" hover className="overflow-hidden flex flex-col">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF3F0]">
        <img
          src={animal.imageUrl}
          alt={animal.name}
          className="h-full w-full object-cover"
        />
        <div className="absolute left-3 top-3">
          <Badge variant="green">{animal.species}</Badge>
        </div>
        {animal.vaccinated && (
          <div className="absolute right-3 top-3">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-medium text-[#176B52] shadow-sm">
              <ShieldCheck className="h-3.5 w-3.5 text-[#238B68]" />
              Vaccinated
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-semibold text-[#26352E]">{animal.name}</h3>
            <p className="text-xs text-[#6B7770]">
              {animal.breed || animal.species} • {animal.gender} • {animal.age || 'Age unknown'}
            </p>
          </div>
        </div>

        <p className="mt-2.5 line-clamp-2 text-sm text-[#6B7770]">{animal.description}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {animal.temperament.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[#F7F9F7] px-2.5 py-0.5 text-[11px] font-medium text-[#495750] border border-[#E2E9E4]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 text-xs text-[#6B7770]">
          <span className="inline-flex items-center gap-1 truncate text-[#176B52] font-medium">
            <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#238B68]" />
            <span className="truncate">{animal.organizationName}</span>
          </span>
          <span className="inline-flex items-center gap-1 shrink-0">
            <MapPin className="h-3.5 w-3.5 text-[#6B7770]" />
            {animal.district}
          </span>
        </div>

        <div className="mt-4 pt-4 border-t border-[#E2E9E4]">
          <Button
            size="sm"
            fullWidth
            onClick={() => navigate(getAnimalDetailsPath(animal.id))}
          >
            View &amp; Adopt
          </Button>
        </div>
      </div>
    </Card>
  );
};
