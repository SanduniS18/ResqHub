import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Share2, MessageCircle, Globe } from 'lucide-react';
import { Logo } from '../common/Logo';
import { APP_CONTACT } from '../../utils/constants';
import { ROUTES } from '../../routes/routePaths';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#E2E9E4] bg-white">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo to={ROUTES.HOME} />
            <p className="text-sm leading-relaxed text-[#6B7770]">
              ResQHub is a centralized web-based Animal Welfare Management System connecting the
              public with verified animal welfare organizations across Sri Lanka for rescue,
              adoption, volunteering, and transparent donations.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { icon: Share2, label: 'Social' },
                { icon: MessageCircle, label: 'Community' },
                { icon: Globe, label: 'Website' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E9E4] bg-[#F7F9F7] text-[#6B7770] transition-colors hover:border-[#176B52] hover:bg-[#E9F5EF] hover:text-[#176B52]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#26352E]">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#6B7770]">
              <li>
                <Link to={ROUTES.HOME} className="hover:text-[#176B52] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to={ROUTES.REPORT_ANIMAL} className="hover:text-[#176B52] transition-colors">
                  Report an Animal
                </Link>
              </li>
              <li>
                <Link to={ROUTES.ADOPTION_LIST} className="hover:text-[#176B52] transition-colors">
                  Adopt an Animal
                </Link>
              </li>
              <li>
                <Link to={ROUTES.VOLUNTEER_EVENTS} className="hover:text-[#176B52] transition-colors">
                  Volunteer Events
                </Link>
              </li>
              <li>
                <Link to={ROUTES.DONATION_CAMPAIGNS} className="hover:text-[#176B52] transition-colors">
                  Donation Campaigns
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#26352E]">About ResQHub</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#6B7770]">
              <li>
                <Link to={ROUTES.ABOUT} className="hover:text-[#176B52] transition-colors">
                  Our Mission &amp; Scope
                </Link>
              </li>
              <li>
                <Link to={ROUTES.ORGANIZATION_REGISTER} className="hover:text-[#176B52] transition-colors">
                  Register an Organization
                </Link>
              </li>
              <li>
                <Link to={ROUTES.CONTACT} className="hover:text-[#176B52] transition-colors">
                  Contact &amp; Support
                </Link>
              </li>
              <li>
                <Link to={ROUTES.DASHBOARD} className="hover:text-[#176B52] transition-colors">
                  User Dashboard
                </Link>
              </li>
              <li>
                <Link to={ROUTES.ORG_DASHBOARD} className="hover:text-[#176B52] transition-colors">
                  Organization Portal
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#26352E]">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#6B7770]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#176B52]" />
                <span>{APP_CONTACT.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#176B52]" />
                <a href={`mailto:${APP_CONTACT.email}`} className="hover:text-[#176B52]">
                  {APP_CONTACT.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#176B52]" />
                <span>{APP_CONTACT.phone}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#E2E9E4] pt-6 text-xs text-[#6B7770] sm:flex-row">
          <p>© 2026 ResQHub – Animal Welfare Management System. University of Kelaniya (BSc.IT Project).</p>
          <p className="text-[#738078]">
            Demo UI • AI validation checks animal presence only • External payment gateway integration
          </p>
        </div>
      </div>
    </footer>
  );
};
