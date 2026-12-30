import React from 'react';
import {
  Users,
  BadgeCheck,
  Clock,
  ClipboardList,
  Activity,
  ScanSearch,
} from 'lucide-react';
import { Card } from '../../../components/ui/Card';

export const AdminStats: React.FC = () => {
  const stats = [
    { label: 'Registered Users', value: '1,250', icon: Users, accent: 'bg-[#E9F5EF] text-[#176B52]' },
    { label: 'Verified Organizations', value: '35', icon: BadgeCheck, accent: 'bg-[#E9F5EF] text-[#238B68]' },
    { label: 'Pending Verifications', value: '08', icon: Clock, accent: 'bg-[#FDF5E6] text-[#9A6810]' },
    { label: 'Total Rescue Reports', value: '420', icon: ClipboardList, accent: 'bg-[#EAF2FB] text-[#1F5F99]' },
    { label: 'Active Rescue Cases', value: '56', icon: Activity, accent: 'bg-[#E9F5EF] text-[#176B52]' },
    { label: 'Pending AI Reviews', value: '12', icon: ScanSearch, accent: 'bg-[#FCEEEE] text-[#B53131]' },
  ];

  return (
    <div className="grid grid-cols-2 gap-3.5 md:grid-cols-3 xl:grid-cols-6">
      {stats.map(({ label, value, icon: Icon, accent }) => (
        <Card key={label} padding="sm" className="flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${accent}`}>
              <Icon className="h-4 w-4" />
            </span>
          </div>
          <div>
            <p className="text-2xl font-bold tracking-tight text-[#26352E]">{value}</p>
            <p className="mt-0.5 text-xs text-[#6B7770]">{label}</p>
          </div>
        </Card>
      ))}
    </div>
  );
};
