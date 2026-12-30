import React, { useState } from 'react';
import { PageHeader } from '../../../components/common/PageHeader';
import { Card } from '../../../components/ui/Card';
import { Badge, getApplicationStatusBadgeVariant } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Modal } from '../../../components/ui/Modal';
import { Textarea } from '../../../components/ui/Textarea';
import { FormField } from '../../../components/forms/FormField';
import { adoptionService } from '../../adoption/adoptionService';
import { formatDate } from '../../../utils/formatDate';
import type { AdoptionApplication } from '../../../types/adoption.types';

export const AdoptionApplicationsPage: React.FC = () => {
  const [apps, setApps] = useState<AdoptionApplication[]>(() =>
    adoptionService.getAllApplications(),
  );
  const [, setRefreshTick] = useState(0);
  const [selected, setSelected] = useState<AdoptionApplication | null>(null);
  const [note, setNote] = useState('');

  const handleDecision = (decision: 'Approved' | 'Rejected') => {
    if (!selected) return;
    adoptionService.reviewApplication(selected.id, decision, note.trim() || undefined);
    setApps(adoptionService.getAllApplications());
    setSelected(null);
    setNote('');
  };

  const handleMarkAdopted = (animalId: string) => {
    adoptionService.markAnimalAdopted(animalId);
    setRefreshTick((t) => t + 1);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Adoption Applications"
        subtitle="Approving an application sets the animal to Adoption Pending (not automatically Adopted). Confirm handover separately once adoption is completed."
      />

      <div className="space-y-4">
        {apps.map((app) => {
          const animal = adoptionService.getAnimalById(app.animalId);
          const isPendingHandover =
            app.status === 'Approved' && animal?.careStatus === 'Adoption Pending';
          const isAdopted = animal?.careStatus === 'Adopted';

          return (
            <Card key={app.id} className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <img
                  src={app.animalImageUrl}
                  alt={app.animalName}
                  className="h-16 w-16 rounded-xl object-cover shrink-0"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-semibold text-[#26352E]">{app.applicantName}</h3>
                    <Badge variant={getApplicationStatusBadgeVariant(app.status)} dot>
                      {app.status}
                    </Badge>
                    {isPendingHandover && <Badge variant="blue">Animal: Adoption Pending</Badge>}
                    {isAdopted && <Badge variant="green">Animal: Adopted</Badge>}
                  </div>
                  <p className="text-xs text-[#6B7770]">
                    Animal: <strong className="text-[#26352E]">{app.animalName}</strong> •{' '}
                    {app.housingType} • {app.district}
                  </p>
                  <p className="text-xs text-[#738078]">
                    Submitted {formatDate(app.submittedAt)} • {app.applicantEmail}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {isPendingHandover && (
                  <Button size="sm" onClick={() => handleMarkAdopted(app.animalId)}>
                    Confirm Adoption Handover
                  </Button>
                )}
                <Button variant="outline" size="sm" onClick={() => setSelected(app)}>
                  Review Application
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected ? `Review Application — ${selected.applicantName}` : ''}
        footer={
          <>
            <Button variant="outline" onClick={() => setSelected(null)}>
              Close
            </Button>
            <Button variant="danger" onClick={() => handleDecision('Rejected')}>
              Reject
            </Button>
            <Button onClick={() => handleDecision('Approved')}>Approve Adoption</Button>
          </>
        }
      >
        {selected && (
          <div className="space-y-4 text-sm text-[#495750]">
            <p>
              <strong>Applicant:</strong> {selected.applicantName} ({selected.applicantPhone})
            </p>
            <p>
              <strong>Animal:</strong> {selected.animalName} ({selected.animalSpecies})
            </p>
            <p>
              <strong>Housing:</strong> {selected.housingType} • Other pets:{' '}
              {selected.hasOtherPets ? 'Yes' : 'No'}
            </p>
            <p>
              <strong>Reason:</strong> {selected.reasonForAdoption}
            </p>
            <FormField label="Decision Note (sent to applicant)">
              <Textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Add feedback or next steps for pickup..."
              />
            </FormField>
          </div>
        )}
      </Modal>
    </div>
  );
};
