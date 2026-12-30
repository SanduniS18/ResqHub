import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ShieldAlert, Check } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { PageHeader } from '../../../components/common/PageHeader';
import { RescueReportForm } from '../components/RescueReportForm';
import type { RescueCase } from '../../../types/rescue.types';
import { ROUTES, getRescueDetailsPath } from '../../../routes/routePaths';

export const ReportAnimalPage: React.FC = () => {
  const navigate = useNavigate();
  const [submittedCase, setSubmittedCase] = useState<RescueCase | null>(null);

  if (submittedCase) {
    return (
      <div className="mx-auto max-w-2xl py-6">
        <Card className="p-8 text-center space-y-5">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E9F5EF] text-[#176B52]">
            <CheckCircle2 className="h-9 w-9" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-[#26352E] sm:text-3xl">
              Your Report Has Been Submitted!
            </h1>
            <p className="mt-1.5 text-sm text-[#6B7770]">
              Thank you for helping an animal in need.
            </p>
          </div>

          <div className="rounded-2xl border border-[#C5E6D6] bg-[#E9F5EF]/70 p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-[#6B7770]">
              Unique Reference Number
            </p>
            <p className="mt-1 text-2xl font-bold tracking-wide text-[#176B52]">
              {submittedCase.referenceCode}
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              <Badge variant="neutral">Status: {submittedCase.status}</Badge>
              <Badge
                variant={
                  submittedCase.aiValidation.state === 'LOW_CONFIDENCE' ? 'amber' : 'green'
                }
              >
                {submittedCase.aiValidation.state === 'LOW_CONFIDENCE'
                  ? 'Awaiting Manual AI Review'
                  : 'AI Validated: Animal Detected'}
              </Badge>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2E9E4] bg-[#F7F9F7] p-4 text-left text-sm space-y-1.5">
            <p>
              <span className="text-[#6B7770]">Animal:</span>{' '}
              <span className="font-medium text-[#26352E]">
                {submittedCase.animalCount} × {submittedCase.animalType} ({submittedCase.observedCondition})
              </span>
            </p>
            <p>
              <span className="text-[#6B7770]">Location:</span>{' '}
              <span className="font-medium text-[#26352E]">
                {submittedCase.location.street}, {submittedCase.location.town},{' '}
                {submittedCase.location.district}
              </span>
            </p>
            <p className="text-xs text-[#6B7770] pt-1">
              Note: Verified organizations will now be able to review this case. No organization has
              accepted it yet.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button onClick={() => navigate(getRescueDetailsPath(submittedCase.id))}>
              View My Report
            </Button>
            <Button variant="outline" onClick={() => navigate(ROUTES.DASHBOARD)}>
              Return to Dashboard
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Report an Animal in Need"
        subtitle="Found an animal that needs help? Share the details with us so verified animal welfare organizations can respond."
        badge={<Badge variant="green">Your report makes a difference</Badge>}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <RescueReportForm
            onSuccess={(created) => setSubmittedCase(created)}
            onCancel={() => navigate(-1)}
          />
        </div>

        {/* Right Helpful Information Panel */}
        <aside className="space-y-5 lg:col-span-4">
          <div className="sticky top-24 space-y-5">
            <Card className="border-[#C5E6D6] bg-[#E9F5EF]/80">
              <h3 className="text-base font-semibold text-[#176B52]">Before You Submit</h3>
              <ul className="mt-4 space-y-3 text-sm text-[#26352E]">
                {[
                  'Upload a clear photograph of the animal.',
                  'Provide an accurate location and landmark.',
                  'Describe what you observed clearly.',
                  'Include useful details that help rescue teams.',
                ].map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#176B52] text-white">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-xs leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card>
              <h3 className="text-base font-semibold text-[#26352E]">How ResQHub Works</h3>
              <ol className="mt-4 space-y-3.5 text-xs text-[#495750]">
                {[
                  { num: '1', title: 'Submit Your Report', text: 'Provide photo, observed condition, and location.' },
                  { num: '2', title: 'Image Validation and Review', text: 'AI checks animal presence. Uncertain images go to admin review.' },
                  { num: '3', title: 'Verified Organizations Coordinate Rescue', text: 'Approved groups accept cases and update progress.' },
                ].map((step) => (
                  <li key={step.num} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E9F5EF] text-xs font-bold text-[#176B52]">
                      {step.num}
                    </span>
                    <div>
                      <p className="font-semibold text-[#26352E]">{step.title}</p>
                      <p className="mt-0.5 text-[#6B7770]">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Card>

            <Card className="border-[#F3DFB4] bg-[#FDF5E6]/80">
              <div className="flex items-start gap-2.5 text-[#9A6810]">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wide">Safety Note</h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#7A530D]">
                    Do not put yourself in danger when approaching an animal. Keep a safe distance
                    and seek appropriate assistance.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </aside>
      </div>
    </div>
  );
};
