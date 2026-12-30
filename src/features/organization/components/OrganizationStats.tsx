import React from 'react';
import { ClipboardList, PawPrint, FileCheck2, HandHeart } from 'lucide-react';
import { Card } from '../../../components/ui/Card';

export const OrganizationStats: React.FC = () => {
  const stats = [
    {
      label: 'Active Rescue Cases',
      value: '12',
      helper: 'Assigned & under treatment',
      icon: ClipboardList,
      accent: 'bg-[#E9F5EF] text-[#176B52]',
    },
    {
      label: 'Animals Under Care',
      value: '18',
      helper: 'In shelter & recovery',
      icon: PawPrint,
      accent: 'bg-[#EAF2FB] text-[#1F5F99]',
    },
    {
      label: 'Pending Adoption Applications',
      value: '06',
      helper: 'Awaiting review',
      icon: FileCheck2,
      accent: 'bg-[#FDF5E6] text-[#9A6810]',
    },
    {
      label: 'Active Donation Campaigns',
      value: '03',
      helper: 'Verified public appeals',
      icon: HandHeart,
      accent: 'bg-[#E9F5EF] text-[#238B68]',
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4 lg:gap-4">
      {stats.map(({ label, value, helper, icon: Icon, accent }) => (
        <Card key={label} padding="md" className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#6B7770]">{label}</p>
            <p className="mt-2 text-2xl font-bold tracking-tight text-[#26352E] sm:text-3xl">
              {value}
            </p>
            <p className="mt-1 hidden text-xs text-[#738078] sm:block">{helper}</p>
          </div>
          <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${accent}`}>
            <Icon className="h-5 w-5" />
          </span>
        </Card>
      ))}
    </div>
  );
};
