import React, { useState } from 'react';
import { BadgeCheck, FileText } from 'lucide-react';
import { PageHeader } from '../../../components/common/PageHeader';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Textarea } from '../../../components/ui/Textarea';
import { FormField } from '../../../components/forms/FormField';
import { organizationService } from '../organizationService';

export const OrganizationProfilePage: React.FC = () => {
  const org = organizationService.getCurrentOrganization();
  const [name, setName] = useState(org.name);
  const [email, setEmail] = useState(org.officialEmail);
  const [phone, setPhone] = useState(org.contactNumber);
  const [address, setAddress] = useState(org.address);
  const [description, setDescription] = useState(org.description);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    organizationService.updateOrganizationProfile(org.id, {
      name,
      officialEmail: email,
      contactNumber: phone,
      address,
      description,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Organization Profile"
        subtitle="Organizations cannot verify themselves; verification status is controlled by platform administrators (BR-02)."
        badge={
          <Badge variant="green">
            <BadgeCheck className="h-3.5 w-3.5" />
            Verified Organization
          </Badge>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <form onSubmit={handleSave} className="space-y-4">
            <FormField label="Organization Name">
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </FormField>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Official Email">
                <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </FormField>
              <FormField label="Contact Number">
                <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
              </FormField>
            </div>
            <FormField label="Address">
              <Input value={address} onChange={(e) => setAddress(e.target.value)} />
            </FormField>
            <FormField label="Mission & Description">
              <Textarea value={description} onChange={(e) => setDescription(e.target.value)} />
            </FormField>
            <div className="flex items-center gap-3">
              <Button type="submit">Save Profile Changes</Button>
              {saved && <span className="text-xs font-medium text-[#238B68]">Changes saved!</span>}
            </div>
          </form>
        </Card>

        <Card className="space-y-4">
          <h3 className="text-base font-semibold text-[#26352E]">Verification Documents</h3>
          {org.documents.map((doc) => (
            <div
              key={doc.id}
              className="flex items-center gap-3 rounded-xl border border-[#E2E9E4] bg-[#F7F9F7] p-3"
            >
              <FileText className="h-5 w-5 shrink-0 text-[#176B52]" />
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-[#26352E]">{doc.name}</p>
                <p className="text-[11px] text-[#6B7770]">{doc.sizeLabel} • Verified</p>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};
