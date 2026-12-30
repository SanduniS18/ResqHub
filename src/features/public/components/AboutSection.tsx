import React from 'react';
import { Camera, ShieldCheck, Route } from 'lucide-react';
import { Card } from '../../../components/ui/Card';

const steps = [
  {
    step: '01',
    icon: Camera,
    title: 'Report an Animal',
    description:
      'Upload a clear photograph, select the Sri Lankan district and landmark, and describe what you observed. Our AI checks animal presence.',
  },
  {
    step: '02',
    icon: ShieldCheck,
    title: 'Verified Organizations Respond',
    description:
      'Only administrator-verified animal welfare organizations can accept rescue cases, coordinate care, and publish official updates.',
  },
  {
    step: '03',
    icon: Route,
    title: 'Track Recovery and Find a Home',
    description:
      'Follow every case through Reported → Assigned → Under Treatment → Recovered → Available for Adoption → Adopted / Closed.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#238B68]">
          How ResQHub Works
        </span>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#26352E] sm:text-4xl">
          A Structured Path From Rescue to Forever Home
        </h2>
        <p className="mt-3 text-base text-[#6B7770]">
          Replacing fragmented social media posts with a centralized, accountable, and transparent
          coordination workflow.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {steps.map(({ step, icon: Icon, title, description }) => (
          <Card key={step} hover className="relative flex flex-col">
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E9F5EF] text-[#176B52]">
                <Icon className="h-6 w-6" />
              </span>
              <span className="text-3xl font-bold text-[#E2E9E4]">{step}</span>
            </div>
            <h3 className="mt-5 text-lg font-semibold text-[#26352E]">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6B7770]">{description}</p>
          </Card>
        ))}
      </div>
    </section>
  );
};
