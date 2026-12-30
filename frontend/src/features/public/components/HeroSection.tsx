import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, PawPrint, ShieldCheck } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { ROUTES } from '../../../routes/routePaths';

export const HeroSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden border-b border-[#E2E9E4] bg-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(233,245,239,0.9),transparent_50%)]" />
      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:py-20">
        <div className="space-y-6 lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C5E6D6] bg-[#E9F5EF] px-3.5 py-1.5 text-xs font-semibold text-[#176B52]">
            <ShieldCheck className="h-4 w-4 text-[#238B68]" />
            Verified Animal Welfare Network — Sri Lanka
          </span>

          <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-[#26352E] sm:text-5xl lg:text-[54px]">
            Together, We Can Make Every <span className="text-[#176B52]">Rescue Matter.</span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[#6B7770] sm:text-lg">
            ResQHub connects compassionate citizens who report animals in need with verified
            animal welfare organizations. Track rescue progress, adopt rescued companions, join
            volunteer events, and support transparent donation campaigns—all in one place.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <Button
              size="lg"
              leftIcon={<PawPrint className="h-5 w-5" />}
              onClick={() => navigate(ROUTES.REPORT_ANIMAL)}
            >
              Report an Animal
            </Button>
            <Button
              variant="outline"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => navigate(ROUTES.ADOPTION_LIST)}
            >
              Explore Animals
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-4 border-t border-[#E2E9E4] pt-6 max-w-lg">
            <div>
              <p className="text-2xl font-bold text-[#176B52]">420+</p>
              <p className="text-xs text-[#6B7770]">Rescue reports tracked</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#176B52]">35</p>
              <p className="text-xs text-[#6B7770]">Verified organizations</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#176B52]">180+</p>
              <p className="text-xs text-[#6B7770]">Successful adoptions</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-[#E2E9E4] bg-[#E9F5EF] shadow-[0_18px_45px_rgba(23,107,82,0.12)]">
              <img
                src="/images/resqhub-hero.png"
                alt="Healthy rescued dog and cat resting peacefully together on a sanctuary lawn"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#E2E9E4] bg-white p-3.5 shadow-lg sm:absolute sm:-bottom-5 sm:left-6 sm:mt-0">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E9F5EF] text-[#176B52]">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#26352E]">AI-Assisted Validation</p>
                <p className="text-xs text-[#6B7770]">Checks animal presence before routing cases</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
