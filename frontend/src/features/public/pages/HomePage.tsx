import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HandHeart, Users } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { FeaturedAnimals } from '../components/FeaturedAnimals';
import { Button } from '../../../components/ui/Button';
import { ROUTES } from '../../../routes/routePaths';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div>
      <HeroSection />
      <AboutSection />
      <FeaturedAnimals />

      {/* Call-to-Action Section */}
      <section className="mx-auto max-w-[1440px] px-4 pb-20 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-3xl bg-[#176B52] px-6 py-14 text-center text-white sm:px-12 lg:py-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_45%)]" />
          <div className="relative z-10 mx-auto max-w-2xl space-y-5">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Be Part of Their Journey.
            </h2>
            <p className="text-base leading-relaxed text-[#E9F5EF]/90">
              Whether you have a weekend to volunteer at a local sanctuary or want to contribute to
              verified medical and vaccination campaigns, every action brings hope to Sri Lanka&apos;s
              rescued animals.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <Button
                size="lg"
                className="bg-white text-[#176B52] hover:bg-[#E9F5EF]"
                leftIcon={<Users className="h-5 w-5" />}
                onClick={() => navigate(ROUTES.VOLUNTEER_EVENTS)}
              >
                Become a Volunteer
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 bg-transparent text-white hover:border-white hover:bg-white/10 hover:text-white"
                leftIcon={<HandHeart className="h-5 w-5" />}
                onClick={() => navigate(ROUTES.DONATION_CAMPAIGNS)}
              >
                Support a Rescue
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
