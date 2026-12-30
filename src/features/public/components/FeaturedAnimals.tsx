import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, Heart } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Badge, getRescueStatusBadgeVariant } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { rescueService } from '../../rescue/rescueService';
import { adoptionService } from '../../adoption/adoptionService';
import {
  ROUTES,
  getAnimalDetailsPath,
  getRescueDetailsPath,
} from '../../../routes/routePaths';

export const FeaturedAnimals: React.FC = () => {
  const navigate = useNavigate();
  const activeRescues = rescueService.getAllCases().slice(0, 3);
  const availableAnimals = adoptionService.getPublicAnimals().slice(0, 3);

  return (
    <>
      {/* Active Rescue Cases */}
      <section className="border-y border-[#E2E9E4] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#238B68]">
                Live Tracking
              </span>
              <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-[#26352E]">
                Active Rescue Cases
              </h2>
              <p className="mt-1.5 text-sm text-[#6B7770]">
                Recent verified reports currently tracked through the ResQHub rescue lifecycle.
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => navigate(ROUTES.MY_REPORTS)}
            >
              View All Cases
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {activeRescues.map((rescue) => (
              <Card key={rescue.id} padding="none" hover className="overflow-hidden flex flex-col">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF3F0]">
                  <img
                    src={rescue.imageUrl}
                    alt={`${rescue.animalType} rescue case in ${rescue.location.district}`}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute left-3 top-3">
                    <Badge variant={getRescueStatusBadgeVariant(rescue.status)} dot>
                      {rescue.status}
                    </Badge>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#176B52]">
                      {rescue.referenceCode}
                    </span>
                    <span className="text-xs text-[#6B7770]">{rescue.animalType}</span>
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold text-[#26352E]">
                    {rescue.observedCondition} {rescue.animalType}
                  </h3>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#6B7770]">
                    <MapPin className="h-4 w-4 text-[#238B68]" />
                    {rescue.location.district} District
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#E2E9E4]">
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
            ))}
          </div>
        </div>
      </section>

      {/* Animals Available for Adoption */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#238B68]">
              Responsible Adoption
            </span>
            <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-[#26352E]">
              Animals Available for Adoption
            </h2>
            <p className="mt-1.5 text-sm text-[#6B7770]">
              Healthy, rescued companions cared for by verified organizations and ready for loving
              homes.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            rightIcon={<ArrowRight className="h-4 w-4" />}
            onClick={() => navigate(ROUTES.ADOPTION_LIST)}
          >
            Browse All Animals
          </Button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {availableAnimals.map((animal) => (
            <Card key={animal.id} padding="none" hover className="overflow-hidden flex flex-col">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF3F0]">
                <img
                  src={animal.imageUrl}
                  alt={animal.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute right-3 top-3">
                  <Badge variant="green">{animal.species}</Badge>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold text-[#26352E]">{animal.name}</h3>
                    <p className="text-xs text-[#6B7770]">
                      {animal.breed || animal.species} • {animal.age || 'Age unknown'}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E9F5EF] text-[#176B52]">
                    <Heart className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-3 line-clamp-2 text-sm text-[#6B7770]">{animal.description}</p>
                <p className="mt-3 text-xs font-medium text-[#176B52]">
                  {animal.organizationName} • {animal.district}
                </p>
                <div className="mt-5 pt-4 border-t border-[#E2E9E4]">
                  <Button
                    size="sm"
                    fullWidth
                    onClick={() => navigate(getAnimalDetailsPath(animal.id))}
                  >
                    Adopt {animal.name}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
};
