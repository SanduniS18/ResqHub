import React, { useState } from 'react';
import { PageHeader } from '../../../components/common/PageHeader';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Modal } from '../../../components/ui/Modal';
import { Textarea } from '../../../components/ui/Textarea';
import { FormField } from '../../../components/forms/FormField';
import { adminService, type FlaggedContentItem } from '../adminService';
import { formatDate } from '../../../utils/formatDate';

export const ContentModerationPage: React.FC = () => {
  const [items, setItems] = useState<FlaggedContentItem[]>(() =>
    adminService.getFlaggedContent(),
  );
  const [selected, setSelected] = useState<FlaggedContentItem | null>(null);
  const [note, setNote] = useState('');

  const handleResolve = (status: FlaggedContentItem['status']) => {
    if (!selected) return;
    setItems(
      adminService.resolveFlag(
        selected.id,
        status,
        note.trim() || `Marked as ${status}.`,
      ),
    );
    setSelected(null);
    setNote('');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Content Moderation"
        subtitle="Review and resolve content flagged by authenticated users (BR-17)."
      />

      <div className="space-y-4">
        {items.map((item) => (
          <Card key={item.id} className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="neutral">{item.targetType}</Badge>
                <Badge
                  variant={
                    item.status === 'Resolved'
                      ? 'green'
                      : item.status === 'Dismissed'
                        ? 'neutral'
                        : 'amber'
                  }
                  dot
                >
                  {item.status}
                </Badge>
              </div>
              <h3 className="text-base font-semibold text-[#26352E]">{item.targetTitle}</h3>
              <p className="text-xs text-[#6B7770]">
                Reason: {item.reason} • Reported by {item.reportedBy} on{' '}
                {formatDate(item.reportedAt)}
              </p>
              {item.decisionNote && (
                <p className="text-xs text-[#176B52] font-medium">
                  Decision: {item.decisionNote}
                </p>
              )}
            </div>
            <Button variant="outline" size="sm" onClick={() => setSelected(item)}>
              Review Flag
            </Button>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title="Moderate Flagged Content"
        footer={
          <>
            <Button variant="outline" onClick={() => setSelected(null)}>
              Cancel
            </Button>
            <Button variant="secondary" onClick={() => handleResolve('Dismissed')}>
              Dismiss Flag
            </Button>
            <Button variant="danger" onClick={() => handleResolve('Resolved')}>
              Remove &amp; Resolve
            </Button>
          </>
        }
      >
        {selected && (
          <div className="space-y-4 text-sm text-[#495750]">
            <p>
              <strong>Item:</strong> {selected.targetTitle}
            </p>
            <p>
              <strong>Reason:</strong> {selected.reason}
            </p>
            <FormField label="Moderation Decision Note">
              <Textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Explain why the flag was resolved or dismissed..."
              />
            </FormField>
          </div>
        )}
      </Modal>
    </div>
  );
};
