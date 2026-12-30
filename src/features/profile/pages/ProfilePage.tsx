import React, { useState } from 'react';
import { PageHeader } from '../../../components/common/PageHeader';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Select } from '../../../components/ui/Select';
import { Textarea } from '../../../components/ui/Textarea';
import { FormField } from '../../../components/forms/FormField';
import { useAuth } from '../../../hooks/useAuth';
import { profileService } from '../profileService';
import { SRI_LANKA_DISTRICTS } from '../../../utils/constants';

export const ProfilePage: React.FC = () => {
  const { user, updateUser } = useAuth();
  const initial = profileService.getProfile();

  const [fullName, setFullName] = useState(user?.fullName || initial.fullName);
  const [email] = useState(user?.email || initial.email);
  const [phoneNumber, setPhoneNumber] = useState(user?.phoneNumber || initial.phoneNumber);
  const [district, setDistrict] = useState(user?.district || initial.district);
  const [bio, setBio] = useState(initial.bio || '');
  const [saved, setSaved] = useState(false);

  const initials = fullName
    .split(' ')
    .map((n: string) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    profileService.updateProfile({ fullName, phoneNumber, district, bio });
    updateUser({ fullName, phoneNumber, district });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Profile"
        subtitle="Manage your personal ResQHub account details."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="flex flex-col items-center text-center space-y-3">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#176B52] text-2xl font-bold text-white shadow-md">
            {initials}
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#26352E]">{fullName}</h2>
            <p className="text-xs text-[#6B7770]">{email}</p>
            <p className="mt-1 inline-block rounded-full bg-[#E9F5EF] px-3 py-0.5 text-[11px] font-semibold text-[#176B52]">
              {user?.role || 'PUBLIC_USER'}
            </p>
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Full Name" required>
                <Input value={fullName} onChange={(e) => setFullName(e.target.value)} required />
              </FormField>
              <FormField label="Email Address">
                <Input value={email} disabled />
              </FormField>
              <FormField label="Contact Number">
                <Input value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} />
              </FormField>
              <FormField label="District">
                <Select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  options={SRI_LANKA_DISTRICTS.map((d) => ({ label: d, value: d }))}
                />
              </FormField>
            </div>
            <FormField label="Bio">
              <Textarea value={bio} onChange={(e) => setBio(e.target.value)} />
            </FormField>
            <div className="flex items-center gap-3">
              <Button type="submit">Save Changes</Button>
              {saved && <span className="text-xs font-medium text-[#238B68]">Profile updated!</span>}
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};
