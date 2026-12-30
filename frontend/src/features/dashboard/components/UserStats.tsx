import React from 'react';
import { PawPrint, Heart, Users, HandHeart } from 'lucide-react';
import { Card } from '../../../components/ui/Card';

export interface UserStatsProps {
  reportsCount: number;
  applicationsCount: number;
  volunteerCount: number;
  totalDonated: string;
}

export const UserStats: React.FC<UserStatsProps> = ({
  reportsCount,
  applicationsCount,
  volunteerCount,
  totalDonated,
}) => {
  const stats = [
    {
      label: 'My Rescue Reports',
      value: String(reportsCount).padStart(2, '0'),
      helper: 'Reports submitted',
      icon: PawPrint,
      accent: 'bg-[#E9F5EF] text-[#176B52]',
    },
    {
      label: 'Adoption Applications',
      value: String(applicationsCount).padStart(2, '0'),
      helper: 'Applications submitted',
      icon: Heart,
      accent: 'bg-[#EAF2FB] text-[#1F5F99]',
    },
    {
      label: 'Volunteer Activities',
      value: String(volunteerCount).padStart(2, '0'),
      helper: 'Event registrations',
      icon: Users,
      accent: 'bg-[#FDF5E6] text-[#9A6810]',
    },
    {
      label: 'Total Donations',
      value: totalDonated,
      helper: 'Successful donations',
      icon: HandHeart,
      accent: 'bg-[#E9F5EF] text-[#238B68]',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map(({ label, value, helper, icon: Icon, accent }) => (
        <Card key={label} padding="md" className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#6B7770]">{label}</p>
            <p className="mt-2 text-2xl font-bold tracking-tight text-[#26352E]">{value}</p>
            <p className="mt-1 text-xs text-[#738078]">{helper}</p>
          </div>
          <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${accent}`}>
            <Icon className="h-5 w-5" />
          </span>
        </Card>
      ))}
    </div>
  );
};
