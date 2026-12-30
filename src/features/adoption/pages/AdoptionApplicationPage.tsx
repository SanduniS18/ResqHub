import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Select } from '../../../components/ui/Select';
import { Textarea } from '../../../components/ui/Textarea';
import { FormField } from '../../../components/forms/FormField';
import { EmptyState } from '../../../components/common/EmptyState';
import { useAuth } from '../../../hooks/useAuth';
import { adoptionService } from '../adoptionService';
import { SRI_LANKA_DISTRICTS } from '../../../utils/constants';
import { ROUTES } from '../../../routes/routePaths';
import type { AdoptionApplication } from '../../../types/adoption.types';

export const AdoptionApplicationPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const animal = id ? adoptionService.getAnimalById(id) : undefined;

  const [fullName, setFullName] = useState(user?.fullName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phoneNumber || '');
  const [district, setDistrict] = useState(user?.district || 'Gampaha');
  const [housingType, setHousingType] = useState<AdoptionApplication['housingType']>('House with Yard');
  const [hasOtherPets, setHasOtherPets] = useState(false);
  const [experienceSummary, setExperienceSummary] = useState('');
  const [reasonForAdoption, setReasonForAdoption] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!animal) {
    return (
      <EmptyState
        title="Animal not found"
        description="Please choose an available animal from the adoption list."
        actionLabel="Browse Animals"
        onAction={() => navigate(ROUTES.ADOPTION_LIST)}
      />
    );
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-xl py-8">
        <Card className="p-8 text-center space-y-4">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E9F5EF] text-[#176B52]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-bold text-[#26352E]">Application Submitted!</h1>
          <p className="text-sm text-[#6B7770]">
            Your adoption application for <strong className="text-[#26352E]">{animal.name}</strong>{' '}
            has been sent to {animal.organizationName} for responsible review.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button onClick={() => navigate(ROUTES.MY_APPLICATIONS)}>View My Applications</Button>
            <Button variant="outline" onClick={() => navigate(ROUTES.ADOPTION_LIST)}>
              Browse More Animals
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !reasonForAdoption.trim()) return;
    adoptionService.submitApplication({
      animalId: animal.id,
      animalName: animal.name,
      animalSpecies: animal.species,
      animalImageUrl: animal.imageUrl,
      organizationId: animal.organizationId,
      organizationName: animal.organizationName,
      applicantId: user?.id || 'usr-001',
      applicantName: fullName.trim(),
      applicantEmail: email.trim(),
      applicantPhone: phone.trim(),
      district,
      housingType,
      hasOtherPets,
      experienceSummary: experienceSummary.trim(),
      reasonForAdoption: reasonForAdoption.trim(),
    });
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#176B52] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> Back to {animal.name}
      </button>

      <Card className="flex items-center gap-4 bg-[#E9F5EF]/60 border-[#C5E6D6]">
        <img
          src={animal.imageUrl}
          alt={animal.name}
          className="h-16 w-20 rounded-xl object-cover shrink-0"
        />
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[#176B52]">
            Adoption Application
          </p>
          <h1 className="text-xl font-bold text-[#26352E]">{animal.name}</h1>
          <p className="text-xs text-[#495750]">
            {animal.organizationName} • {animal.species} • {animal.district}
          </p>
        </div>
      </Card>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="Full Name" required>
              <Input value={fullName} onChange={(e) => setFullName(e.target.value)} required />
            </FormField>
            <FormField label="Email Address" required>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </FormField>
            <FormField label="Phone Number" required>
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} required />
            </FormField>
            <FormField label="District" required>
              <Select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                options={SRI_LANKA_DISTRICTS.map((d) => ({ label: d, value: d }))}
              />
            </FormField>
            <FormField label="Housing Type" required>
              <Select
                value={housingType}
                onChange={(e) =>
                  setHousingType(e.target.value as AdoptionApplication['housingType'])
                }
                options={[
                  { label: 'House with Yard', value: 'House with Yard' },
                  { label: 'House without Yard', value: 'House without Yard' },
                  { label: 'Apartment', value: 'Apartment' },
                  { label: 'Other', value: 'Other' },
                ]}
              />
            </FormField>
            <div className="flex items-end pb-2">
              <label className="inline-flex items-center gap-2 text-sm text-[#26352E] cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasOtherPets}
                  onChange={(e) => setHasOtherPets(e.target.checked)}
                  className="h-4 w-4 rounded border-[#E2E9E4] accent-[#176B52]"
                />
                I currently have other pets at home
              </label>
            </div>
          </div>

          <FormField label="Previous Pet Care Experience">
            <Textarea
              value={experienceSummary}
              onChange={(e) => setExperienceSummary(e.target.value)}
              placeholder="Share briefly about any pets you have cared for..."
              className="min-h-[88px]"
            />
          </FormField>

          <FormField label="Why would you like to adopt this animal?" required>
            <Textarea
              value={reasonForAdoption}
              onChange={(e) => setReasonForAdoption(e.target.value)}
              placeholder="Tell the organization about the home environment you can provide..."
              required
            />
          </FormField>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" type="button" onClick={() => navigate(-1)}>
              Cancel
            </Button>
            <Button type="submit">Submit Adoption Application</Button>
          </div>
        </form>
      </Card>
    </div>
  );
};
