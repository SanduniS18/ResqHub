import React, { useState } from 'react';
import { FileText } from 'lucide-react';
import { PageHeader } from '../../../components/common/PageHeader';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Modal } from '../../../components/ui/Modal';
import { Textarea } from '../../../components/ui/Textarea';
import { FormField } from '../../../components/forms/FormField';
import { VerificationTable } from '../components/VerificationTable';
import { organizationService } from '../../organization/organizationService';
import { adminService } from '../adminService';
import type { Organization } from '../../../types/organization.types';

export const OrganizationVerificationPage: React.FC = () => {
  const [orgs, setOrgs] = useState<Organization[]>(() =>
    organizationService.getAllOrganizations(),
  );
  const [selected, setSelected] = useState<Organization | null>(null);
  const [note, setNote] = useState('');

  const decide = (status: Organization['verificationStatus']) => {
    if (!selected) return;
    organizationService.updateVerificationStatus(selected.id, status, note.trim() || undefined);
    adminService.logActivity(
      `Organization "${selected.name}" verification set to ${status}.`,
      'Verification',
      status === 'VERIFIED' ? 'Completed' : 'Flagged',
    );
    setOrgs(organizationService.getAllOrganizations());
    setSelected(null);
    setNote('');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Organization Verification"
        subtitle="Only administrators may approve, reject, or request corrections for organization verification (BR-02)."
      />
      <Card padding="none" className="overflow-hidden">
        <VerificationTable organizations={orgs} onReview={setSelected} />
      </Card>

      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected ? `Verify ${selected.name}` : ''}
        description="Provide a reason when rejecting or requesting corrections."
        footer={
          <>
            <Button variant="outline" onClick={() => setSelected(null)}>
              Close
            </Button>
            <Button variant="danger" onClick={() => decide('REJECTED')}>
              Reject
            </Button>
            <Button variant="secondary" onClick={() => decide('CORRECTION_REQUIRED')}>
              Request Correction
            </Button>
            <Button onClick={() => decide('VERIFIED')}>Approve Organization</Button>
          </>
        }
      >
        {selected && (
          <div className="space-y-4 text-sm text-[#495750]">
            <p>
              <strong>Representative:</strong> {selected.representativeName} (
              {selected.representativeEmail})
            </p>
            <p>
              <strong>Address:</strong> {selected.address}, {selected.district}
            </p>
            <p>{selected.description}</p>
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#6B7770]">
                Submitted Evidence
              </p>
              {selected.documents.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center gap-2.5 rounded-xl border border-[#E2E9E4] bg-[#F7F9F7] px-3 py-2 text-xs"
                >
                  <FileText className="h-4 w-4 text-[#176B52]" />
                  <span className="font-medium text-[#26352E]">{doc.name}</span>
                  <span className="text-[#6B7770]">({doc.sizeLabel})</span>
                </div>
              ))}
            </div>
            <FormField label="Verification / Rejection Note">
              <Textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Record verification remarks or reason for rejection..."
              />
            </FormField>
          </div>
        )}
      </Modal>
    </div>
  );
};
