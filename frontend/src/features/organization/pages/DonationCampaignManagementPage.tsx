import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { PageHeader } from '../../../components/common/PageHeader';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Modal } from '../../../components/ui/Modal';
import { Input } from '../../../components/ui/Input';
import { Select } from '../../../components/ui/Select';
import { Textarea } from '../../../components/ui/Textarea';
import { FormField } from '../../../components/forms/FormField';
import { donationService } from '../../donations/donationService';
import { CAMPAIGN_CATEGORIES } from '../../../utils/constants';
import { calculateProgressPercentage, formatCurrency } from '../../../utils/formatCurrency';
import type { DonationCampaign } from '../../../types/donation.types';
import dogPuppyImg from '../../../assets/images/dog-puppy.jpg';

export const DonationCampaignManagementPage: React.FC = () => {
  const [campaigns, setCampaigns] = useState<DonationCampaign[]>(() =>
    donationService.getVerifiedCampaigns(),
  );
  const [open, setOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<DonationCampaign['category']>('Medical Treatment');
  const [targetAmount, setTargetAmount] = useState(100000);
  const [description, setDescription] = useState('');

  const handleCreate = () => {
    if (!title.trim() || !description.trim()) return;
    donationService.createCampaign({
      title: title.trim(),
      category,
      targetAmount,
      description: description.trim(),
      organizationId: 'org-001',
      organizationName: 'Human Society – UOK',
      organizationVerified: true,
      status: 'Active',
      imageUrl: dogPuppyImg,
    });
    setCampaigns(donationService.getVerifiedCampaigns());
    setOpen(false);
    setTitle('');
    setDescription('');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Donation Campaigns"
        subtitle="Manage verified fundraising campaigns. Received totals update strictly from verified gateway transactions."
        actions={
          <Button leftIcon={<Plus className="h-4 w-4" />} onClick={() => setOpen(true)}>
            Create Campaign
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {campaigns.map((c) => {
          const pct = calculateProgressPercentage(c.receivedAmount, c.targetAmount);
          return (
            <Card key={c.id} className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge variant="green">{c.category}</Badge>
                <Badge variant="blue">{c.status}</Badge>
              </div>
              <h3 className="text-base font-semibold text-[#26352E]">{c.title}</h3>
              <p className="line-clamp-2 text-xs text-[#6B7770]">{c.description}</p>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E9F5EF]">
                <div className="h-full rounded-full bg-[#176B52]" style={{ width: `${pct}%` }} />
              </div>
              <div className="flex justify-between text-xs">
                <span className="font-bold text-[#176B52]">
                  {formatCurrency(c.receivedAmount)}
                </span>
                <span className="text-[#6B7770]">Target: {formatCurrency(c.targetAmount)}</span>
              </div>
            </Card>
          );
        })}
      </div>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Create Donation Campaign"
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreate}>Publish Campaign</Button>
          </>
        }
      >
        <div className="space-y-4">
          <FormField label="Campaign Title" required>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} />
          </FormField>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="Category">
              <Select
                value={category}
                onChange={(e) => setCategory(e.target.value as DonationCampaign['category'])}
                options={CAMPAIGN_CATEGORIES.map((c) => ({ label: c, value: c }))}
              />
            </FormField>
            <FormField label="Target Amount (LKR)">
              <Input
                type="number"
                min={5000}
                step={1000}
                value={targetAmount}
                onChange={(e) => setTargetAmount(Number(e.target.value))}
              />
            </FormField>
          </div>
          <FormField label="Campaign Description" required>
            <Textarea value={description} onChange={(e) => setDescription(e.target.value)} />
          </FormField>
        </div>
      </Modal>
    </div>
  );
};
