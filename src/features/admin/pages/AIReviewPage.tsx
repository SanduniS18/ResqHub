import React, { useState } from 'react';
import { PageHeader } from '../../../components/common/PageHeader';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Modal } from '../../../components/ui/Modal';
import { Textarea } from '../../../components/ui/Textarea';
import { FormField } from '../../../components/forms/FormField';
import { adminService } from '../adminService';
import type { AIReviewItem } from '../../../types/rescue.types';
import { formatDateTime } from '../../../utils/formatDate';

export const AIReviewPage: React.FC = () => {
  const [items, setItems] = useState<AIReviewItem[]>(() => adminService.getAIReviewQueue());
  const [selected, setSelected] = useState<AIReviewItem | null>(null);
  const [note, setNote] = useState('');

  const handleDecision = (decision: 'Approved' | 'Rejected') => {
    if (!selected) return;
    const updated = adminService.decideAIReview(
      selected.id,
      decision,
      note.trim() || `Manually ${decision.toLowerCase()} by administrator.`,
    );
    setItems(updated);
    setSelected(null);
    setNote('');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Validation Review Queue"
        subtitle="Human oversight for low-confidence animal-presence validation results (BR-08). No clinical diagnosis is performed."
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <Card key={item.id} padding="none" className="overflow-hidden flex flex-col">
            <img
              src={item.imageUrl}
              alt={item.referenceCode}
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="flex flex-1 flex-col p-5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-[#176B52]">{item.referenceCode}</span>
                <Badge variant={item.reviewStatus === 'Pending' ? 'amber' : item.reviewStatus === 'Approved' ? 'green' : 'red'}>
                  {item.reviewStatus}
                </Badge>
              </div>
              <p className="text-xs text-[#6B7770]">
                {item.animalType} • {item.district} • AI Confidence: <strong>{item.confidenceScore}%</strong>
              </p>
              <p className="text-[11px] text-[#738078]">
                Submitted {formatDateTime(item.submittedAt)} by {item.reporterName}
              </p>
              {item.reviewNote && (
                <p className="rounded-lg bg-[#F7F9F7] p-2 text-xs text-[#495750]">
                  {item.reviewNote}
                </p>
              )}
              <div className="mt-auto pt-3 border-t border-[#E2E9E4]">
                <Button
                  variant={item.reviewStatus === 'Pending' ? 'primary' : 'outline'}
                  size="sm"
                  fullWidth
                  onClick={() => setSelected(item)}
                >
                  {item.reviewStatus === 'Pending' ? 'Review Image' : 'View Decision'}
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected ? `Manual AI Review — ${selected.referenceCode}` : ''}
        description="Confirm whether this photograph clearly contains an animal requiring rescue."
        footer={
          <>
            <Button variant="outline" onClick={() => setSelected(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={() => handleDecision('Rejected')}>
              No Animal / Reject
            </Button>
            <Button onClick={() => handleDecision('Approved')}>Confirm Animal Present</Button>
          </>
        }
      >
        {selected && (
          <div className="space-y-4">
            <img
              src={selected.imageUrl}
              alt={selected.referenceCode}
              className="aspect-[16/10] w-full rounded-xl object-cover"
            />
            <FormField label="Reviewer Note">
              <Textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Add context for your manual override decision..."
              />
            </FormField>
          </div>
        )}
      </Modal>
    </div>
  );
};
