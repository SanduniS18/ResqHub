import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Building2, Calendar, Flag, MapPin } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Badge, getRescueStatusBadgeVariant } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Modal } from '../../../components/ui/Modal';
import { Textarea } from '../../../components/ui/Textarea';
import { FormField } from '../../../components/forms/FormField';
import { EmptyState } from '../../../components/common/EmptyState';
import { RescueStatusTimeline } from '../components/RescueStatusTimeline';
import { AIValidationStatus } from '../components/AIValidationStatus';
import { rescueService } from '../rescueService';
import { useAuth } from '../../../hooks/useAuth';
import { formatDateTime } from '../../../utils/formatDate';
import { ROUTES } from '../../../routes/routePaths';

export const RescueDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [flagOpen, setFlagOpen] = useState(false);
  const [flagReason, setFlagReason] = useState('');
  const [flagged, setFlagged] = useState(false);

  const rescue = id ? rescueService.getCaseById(id) : undefined;

  if (!rescue) {
    return (
      <EmptyState
        title="Rescue case not found"
        description="The requested rescue report could not be located."
        actionLabel="Back to Rescue Reports"
        onAction={() => navigate(ROUTES.MY_REPORTS)}
      />
    );
  }

  // Enforce ownership check for authenticated public users
  const isUnauthorizedPublicView =
    user?.role === 'PUBLIC_USER' && rescue.reporterId !== user.id;

  if (isUnauthorizedPublicView) {
    return (
      <EmptyState
        title="Access restricted"
        description="Public users can only view rescue reports that they submitted themselves."
        actionLabel="View My Reports"
        onAction={() => navigate(ROUTES.MY_REPORTS)}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#176B52] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <Button
          variant="outline"
          size="sm"
          leftIcon={<Flag className="h-4 w-4" />}
          onClick={() => setFlagOpen(true)}
          disabled={flagged}
        >
          {flagged ? 'Content Flagged' : 'Flag Suspicious Content'}
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <Card padding="none" className="overflow-hidden">
            <img
              src={rescue.imageUrl}
              alt={`${rescue.animalType} rescue case`}
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="space-y-3 p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-[#176B52]">{rescue.referenceCode}</span>
                <Badge variant={getRescueStatusBadgeVariant(rescue.status)} dot>
                  {rescue.status}
                </Badge>
              </div>
              <h1 className="text-xl font-bold text-[#26352E]">
                {rescue.observedCondition} {rescue.animalType}
              </h1>
              <p className="text-sm leading-relaxed text-[#495750]">{rescue.description}</p>
            </div>
          </Card>

          <AIValidationStatus result={rescue.aiValidation} />
        </div>

        <div className="space-y-6 lg:col-span-7">
          <Card className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#6B7770]">Location</p>
              <p className="flex items-start gap-2 text-sm font-medium text-[#26352E]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#176B52]" />
                <span>
                  {rescue.location.street}, {rescue.location.town}, {rescue.location.district}
                </span>
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#6B7770]">Submission Date</p>
              <p className="flex items-center gap-2 text-sm font-medium text-[#26352E]">
                <Calendar className="h-4 w-4 text-[#176B52]" />
                {formatDateTime(rescue.submittedAt)}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#6B7770]">Assigned Organization</p>
              <p className="flex items-center gap-2 text-sm font-medium text-[#26352E]">
                <Building2 className="h-4 w-4 text-[#176B52]" />
                {rescue.assignedOrganizationName || 'Awaiting verified organization assignment'}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#6B7770]">Animals Reported</p>
              <p className="text-sm font-medium text-[#26352E]">
                {rescue.animalCount} × {rescue.animalType}
              </p>
            </div>
          </Card>

          <Card>
            <h2 className="mb-5 text-lg font-semibold text-[#26352E]">Rescue Lifecycle Progress</h2>
            <RescueStatusTimeline
              currentStatus={rescue.status}
              history={rescue.statusHistory}
            />
          </Card>
        </div>
      </div>

      {/* BR-17 Content Flagging Modal */}
      <Modal
        isOpen={flagOpen}
        onClose={() => setFlagOpen(false)}
        title="Flag Suspicious Content"
        description="Authenticated users may report inappropriate or suspicious rescue posts for administrator review."
        footer={
          <>
            <Button variant="outline" onClick={() => setFlagOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                setFlagged(true);
                setFlagOpen(false);
              }}
              disabled={!flagReason.trim()}
            >
              Submit Report
            </Button>
          </>
        }
      >
        <FormField label="Reason for reporting" required>
          <Textarea
            value={flagReason}
            onChange={(e) => setFlagReason(e.target.value)}
            placeholder="Describe why this report appears suspicious or inaccurate..."
          />
        </FormField>
      </Modal>
    </div>
  );
};
