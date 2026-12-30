import React, { useState } from 'react';
import { PageHeader } from '../../../components/common/PageHeader';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { FormField } from '../../../components/forms/FormField';

export const SettingsPage: React.FC = () => {
  const [rescueUpdates, setRescueUpdates] = useState(true);
  const [adoptionUpdates, setAdoptionUpdates] = useState(true);
  const [volunteerEvents, setVolunteerEvents] = useState(true);
  const [donationReceipts, setDonationReceipts] = useState(true);
  const [saved, setSaved] = useState(false);

  return (
    <div className="space-y-6 max-w-3xl">
      <PageHeader
        title="Account Settings"
        subtitle="Update your password, notification preferences, and privacy controls."
      />

      <Card className="space-y-4">
        <h3 className="text-base font-semibold text-[#26352E]">Notification Preferences</h3>
        {[
          { label: 'Rescue case status updates', checked: rescueUpdates, set: setRescueUpdates },
          { label: 'Adoption application decisions', checked: adoptionUpdates, set: setAdoptionUpdates },
          { label: 'New volunteer events in my district', checked: volunteerEvents, set: setVolunteerEvents },
          { label: 'Verified donation receipts', checked: donationReceipts, set: setDonationReceipts },
        ].map(({ label, checked, set }) => (
          <label key={label} className="flex items-center justify-between gap-4 text-sm text-[#495750] cursor-pointer">
            <span>{label}</span>
            <input
              type="checkbox"
              checked={checked}
              onChange={(e) => set(e.target.checked)}
              className="h-4 w-4 rounded accent-[#176B52]"
            />
          </label>
        ))}
      </Card>

      <Card className="space-y-4">
        <h3 className="text-base font-semibold text-[#26352E]">Change Password</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="Current Password">
            <Input type="password" placeholder="Enter current password" />
          </FormField>
          <FormField label="New Password">
            <Input type="password" placeholder="Minimum 8 characters" />
          </FormField>
        </div>
        <div className="flex items-center gap-3">
          <Button
            onClick={() => {
              setSaved(true);
              setTimeout(() => setSaved(false), 2000);
            }}
          >
            Save Settings
          </Button>
          {saved && <span className="text-xs font-medium text-[#238B68]">Preferences saved!</span>}
        </div>
      </Card>
    </div>
  );
};
