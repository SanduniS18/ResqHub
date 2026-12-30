import React from 'react';
import { ShieldCheck, Eye, HeartHandshake, Users, AlertCircle } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { PageHeader } from '../../../components/common/PageHeader';

export const AboutPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-10">
      <PageHeader
        title="About ResQHub"
        subtitle="A centralized web-based Animal Welfare Management System developed for Sri Lanka."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-semibold text-[#26352E]">Our Purpose</h2>
          <p className="text-sm leading-relaxed text-[#6B7770]">
            Animal welfare activities in Sri Lanka—such as rescue reporting, adoption appeals,
            volunteer recruitment, and fundraising—frequently rely on fragmented social media
            posts. Important cases can easily disappear from feeds, delaying responses and making
            it difficult for the public to track outcomes or identify verified organizations.
          </p>
          <p className="text-sm leading-relaxed text-[#6B7770]">
            ResQHub brings rescue reporting, AI-assisted animal-presence image validation,
            centralized rescue lifecycle tracking, searchable adoption portals, volunteer event
            coordination, and verified online donation campaigns into one trustworthy platform.
          </p>
          <div className="grid grid-cols-1 gap-4 pt-3 sm:grid-cols-2">
            {[
              { icon: ShieldCheck, title: 'Admin-Verified Organizations', text: 'Only verified groups can manage rescue cases, listings, events, and campaigns.' },
              { icon: Eye, title: 'Transparent Case Tracking', text: 'Six-stage status lifecycle appended permanently without silently overwriting history.' },
              { icon: Users, title: 'Community Volunteering', text: 'Central event calendar with automatic capacity checks and waitlist management.' },
              { icon: HeartHandshake, title: 'Verified Donation Flow', text: 'External third-party payment gateway integration with server-side verification.' },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-xl border border-[#E2E9E4] bg-[#F7F9F7] p-4">
                <Icon className="h-5 w-5 text-[#176B52]" />
                <h3 className="mt-2.5 text-sm font-semibold text-[#26352E]">{title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6B7770]">{text}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="bg-[#E9F5EF]/60 border-[#C5E6D6] space-y-4">
          <div className="flex items-center gap-2 text-[#176B52]">
            <AlertCircle className="h-5 w-5" />
            <h2 className="text-base font-semibold">Project Scope Notice</h2>
          </div>
          <p className="text-xs leading-relaxed text-[#495750]">
            Developed as an academic Software Development Project at the Department of Industrial
            Management, University of Kelaniya, in consultation with the Human Society – UOK and
            contextual field observations at Baw Baw Sanctuary.
          </p>
          <ul className="space-y-2 text-xs text-[#495750] list-disc pl-4">
            <li>AI validation checks animal presence only—never veterinary diagnosis or disease detection.</li>
            <li>ResQHub never stores raw card numbers, CVVs, or sensitive payment credentials.</li>
            <li>No real-time turn-by-turn GPS navigation is included in this phase.</li>
          </ul>
        </Card>
      </div>
    </div>
  );
};
