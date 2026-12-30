import React, { useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import { PageHeader } from '../../../components/common/PageHeader';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Modal } from '../../../components/ui/Modal';
import { Select } from '../../../components/ui/Select';
import { Textarea } from '../../../components/ui/Textarea';
import { FormField } from '../../../components/forms/FormField';
import { OrganizationRescueTable } from '../components/OrganizationRescueTable';
import { rescueService } from '../../rescue/rescueService';
import { useAuth } from '../../../hooks/useAuth';
import { RESCUE_STATUS_FLOW } from '../../../utils/constants';
import type { RescueCase, RescueStatus } from '../../../types/rescue.types';

export const OrganizationRescueCasesPage: React.FC = () => {
  const { user } = useAuth();
  const orgName = user?.organizationName || 'Human Society – UOK';
  const isVerified = user?.organizationVerified !== false;
  const [cases, setCases] = useState<RescueCase[]>(() => rescueService.getAllCases());
  const [selected, setSelected] = useState<RescueCase | null>(null);
  const [nextStatus, setNextStatus] = useState<RescueStatus>('Assigned');
  const [updateNote, setUpdateNote] = useState('');

  const openModal = (rescue: RescueCase) => {
    if (!isVerified) return;
    setSelected(rescue);
    setNextStatus(rescue.status === 'Reported' ? 'Assigned' : rescue.status);
    setUpdateNote('');
  };

  const handleSave = () => {
    if (!selected || !isVerified) return;
    rescueService.updateCaseStatus(
      selected.id,
      nextStatus,
      updateNote.trim() || `Status updated to ${nextStatus}.`,
      orgName,
    );
    setCases(rescueService.getAllCases());
    setSelected(null);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Rescue Cases Management"
        subtitle="Review validated rescue reports, accept unassigned cases, and append lifecycle status updates (BR-01, BR-09, BR-10, BR-11)."
      />

      {!isVerified && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-[#F3DFB4] bg-[#FDF5E6] p-4 text-sm text-[#9A6810]"
        >
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-semibold">Organization Verification Required</p>
            <p className="mt-0.5 text-xs leading-relaxed text-[#7A530D]">
              Your organization must be approved by a platform administrator before accepting or
              updating rescue cases. You currently have read-only access.
            </p>
          </div>
        </div>
      )}

      <Card padding="none" className="overflow-hidden">
        <OrganizationRescueTable
          cases={cases}
          onAction={openModal}
          actionDisabled={!isVerified}
          actionLabel={(r) =>
            !isVerified
              ? 'Verification Required'
              : r.status === 'Reported'
                ? 'Accept / Update'
                : 'Update Status'
          }
        />
      </Card>

      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected ? `Manage ${selected.referenceCode}` : ''}
        description="Status updates are appended to the case history and never silently overwritten."
        footer={
          <>
            <Button variant="outline" onClick={() => setSelected(null)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Save Status Update</Button>
          </>
        }
      >
        {selected && (
          <div className="space-y-4">
            <div className="flex gap-3 rounded-xl border border-[#E2E9E4] bg-[#F7F9F7] p-3">
              <img
                src={selected.imageUrl}
                alt={selected.animalType}
                className="h-16 w-20 rounded-lg object-cover shrink-0"
              />
              <div className="text-xs text-[#495750]">
                <p className="font-semibold text-[#26352E]">
                  {selected.observedCondition} {selected.animalType} — {selected.location.district}
                </p>
                <p className="mt-1 line-clamp-2">{selected.description}</p>
              </div>
            </div>

            <FormField label="New Rescue Status" required>
              <Select
                value={nextStatus}
                onChange={(e) => setNextStatus(e.target.value as RescueStatus)}
                options={RESCUE_STATUS_FLOW.map((s) => ({ label: s, value: s }))}
              />
            </FormField>

            <FormField label="Update Note (visible to reporter)" required>
              <Textarea
                value={updateNote}
                onChange={(e) => setUpdateNote(e.target.value)}
                placeholder="Describe rescue action, treatment progress, or recovery update..."
              />
            </FormField>
          </div>
        )}
      </Modal>
    </div>
  );
};
