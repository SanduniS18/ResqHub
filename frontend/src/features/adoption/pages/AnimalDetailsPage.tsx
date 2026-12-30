import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, BadgeCheck, CheckCircle2, Heart, MapPin, ShieldCheck } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { EmptyState } from '../../../components/common/EmptyState';
import { adoptionService } from '../adoptionService';
import { ROUTES, getAdoptionApplyPath } from '../../../routes/routePaths';

export const AnimalDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const animal = id ? adoptionService.getAnimalById(id) : undefined;

  if (!animal) {
    return (
      <EmptyState
        title="Animal profile not found"
        description="This listing may have been adopted or removed."
        actionLabel="Browse Available Animals"
        onAction={() => navigate(ROUTES.ADOPTION_LIST)}
      />
    );
  }

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#176B52] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Adoption List
      </button>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Card padding="none" className="overflow-hidden">
            <img
              src={animal.imageUrl}
              alt={animal.name}
              className="aspect-[4/3] w-full object-cover"
            />
          </Card>
        </div>

        <div className="space-y-5 lg:col-span-6">
          <Card className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="green" dot>
                {animal.careStatus}
              </Badge>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#176B52]">
                <BadgeCheck className="h-4 w-4 text-[#238B68]" />
                {animal.organizationName}
              </span>
            </div>

            <div>
              <h1 className="text-3xl font-bold text-[#26352E]">{animal.name}</h1>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-[#6B7770]">
                <MapPin className="h-4 w-4 text-[#238B68]" />
                {animal.district} District, Sri Lanka
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: 'Species', value: animal.species },
                { label: 'Age', value: animal.age || 'Unknown' },
                { label: 'Gender', value: animal.gender },
                { label: 'Size', value: animal.size },
              ].map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl border border-[#E2E9E4] bg-[#F7F9F7] px-3 py-2.5 text-center"
                >
                  <p className="text-[11px] text-[#6B7770]">{spec.label}</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#26352E]">{spec.value}</p>
                </div>
              ))}
            </div>

            <div>
              <h2 className="text-sm font-semibold text-[#26352E]">About {animal.name}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#495750]">{animal.description}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {animal.temperament.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[#C5E6D6] bg-[#E9F5EF] px-3 py-1 text-xs font-medium text-[#176B52]"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 border-t border-[#E2E9E4] pt-4 text-xs text-[#495750]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#238B68]" />
                {animal.vaccinated ? 'Vaccinated' : 'Vaccination Pending'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#238B68]" />
                {animal.sterilized ? 'Sterilized' : 'Not yet sterilized'}
              </span>
            </div>

            <Button
              size="lg"
              fullWidth
              leftIcon={<Heart className="h-5 w-5" />}
              disabled={animal.careStatus !== 'Available for Adoption'}
              onClick={() => navigate(getAdoptionApplyPath(animal.id))}
            >
              {animal.careStatus === 'Available for Adoption'
                ? `Apply to Adopt ${animal.name}`
                : 'Currently Unavailable'}
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};
