import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { PageHeader } from '../../../components/common/PageHeader';
import { Card } from '../../../components/ui/Card';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import { FormField } from '../../../components/forms/FormField';

export const AdminSettingsPage: React.FC = () => {
  const [aiThreshold, setAiThreshold] = useState('70');
  const [saved, setSaved] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Administrator Settings"
        subtitle="Configure platform governance thresholds and verification rules."
      />

      <Card className="max-w-2xl space-y-5">
        <div className="flex items-start gap-3 rounded-xl border border-[#C5E6D6] bg-[#E9F5EF]/70 p-4 text-xs text-[#176B52]">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />
          <p className="leading-relaxed">
            Administrators cannot manually mark unverified online donations as successful. Payment
            verification strictly requires an authenticated server-side gateway notification
            (BR-22, BR-23).
          </p>
        </div>

        <FormField
          label="AI Animal-Presence Minimum Confidence Threshold (%)"
          helperText="Submissions below this threshold are automatically routed to the manual AI review queue."
        >
          <Input
            type="number"
            min={50}
            max={95}
            value={aiThreshold}
            onChange={(e) => setAiThreshold(e.target.value)}
          />
        </FormField>

        <div className="flex items-center gap-3">
          <Button
            onClick={() => {
              setSaved(true);
              setTimeout(() => setSaved(false), 2000);
            }}
          >
            Save Settings
          </Button>
          {saved && <span className="text-xs font-medium text-[#238B68]">Settings updated!</span>}
        </div>
      </Card>
    </div>
  );
};
