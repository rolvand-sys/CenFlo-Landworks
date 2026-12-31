import { useState } from 'react';
import {
  CalendarDays,
  Clock,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCallModal } from '../context/CallContext';
import { useCms } from '../context/CmsContext';
import {
  CENFLO_FACEBOOK_URL,
  CENFLO_GOOGLE_PROFILE_URL,
  CENFLO_INSTAGRAM_URL,
} from '../data/defaultCms';
import { resolveAssetUrl } from '../utils/assetUrl';
import { BrandMark } from './BrandMark';
import { FooterLocationMap } from './FooterLocationMap';

interface FooterProps {
  onOpenContractorTool: () => void;
  onOpenOwnerDashboard: () => void;
  onOpenAdminCms?: () => void;
}

const SERVICE_BASE_TAG = 'Dade City · Pasco, Hillsborough, Hernando, Citrus, Sumter & Polk';

export function Footer({
  onOpenContractorTool,
  onOpenOwnerDashboard,
  onOpenAdminCms,
}: FooterProps) {
  const { language, t } = useLanguage();
  const { openCallModal } = useCallModal();
  const { cms } = useCms();
  const biz = cms.business;
  const footerCopy = cms.sections.footer;
  const [logoFailed, setLogoFailed] = useState(false);

  const cityBadges =
    biz.serviceCities.length > 0
      ? biz.serviceCities
      : [
          'Pasco County',
          'Hillsborough County',
          'Hernando County',
          'Citrus County',
          'Sumter County',
          'Polk County',
          'Dade City',
          'Wesley Chapel',
          'Zephyrhills',
          'Brooksville',
          'Lakeland',
          'Tampa',
        ];

  const hasPhone = Boolean(biz.phone && biz.phone.trim().length > 0);
  const hasEmail = Boolean(biz.email && biz.email.trim().length > 0);

  return (
    <footer className="bg-[#151715] text-[#F6F8F5] border-t border-[#77A249]/45">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-28 sm:pb-28 space-y-10">
        {/* Top Row: Brand Identity, Base Location, Schedule & Service Area */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/12">
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              {biz.logoUrl && !logoFailed ? (
                <div className="bg-white rounded-lg px-2.5 py-1.5 shadow-md inline-flex items-center justify-center border border-[#77A249]/50">
                  <img
                    src={resolveAssetUrl(biz.logoUrl)}
                    alt={biz.businessName}
                    referrerPolicy="no-referrer"
                    onError={() => setLogoFailed(true)}
                    className="h-14 w-auto max-w-[140px] object-contain"
                  />
                </div>
              ) : (
                <BrandMark size="md" />
              )}
            </div>
            <div>
              <p className="font-display font-bold text-xl text-[#9CC966] leading-snug tracking-tight">
                {biz.businessName}
              </p>
              <p className="text-xs text-white/80 font-medium mt-0.5">
                {SERVICE_BASE_TAG}
              </p>
            </div>
            <p className="text-xs sm:text-sm text-[#F6F8F5]/85 leading-relaxed max-w-sm">
              {footerCopy.tagline[language]}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9CC966] font-sans">
              {t.footer.contactTitle}
            </p>
            <ul className="space-y-2.5 text-sm text-[#F6F8F5]">
              {hasPhone && (
                <li>
                  <a
                    href={biz.phoneHref}
                    onClick={(e) => {
                      e.preventDefault();
                      openCallModal();
                    }}
                    className="inline-flex items-center gap-2 hover:text-[#9CC966] transition-colors font-mono tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#9CC966] shrink-0" aria-hidden="true" />
                    <span>{biz.phone}</span>
                  </a>
                </li>
              )}

              {hasEmail && (
                <li>
                  <a
                    href={`mailto:${biz.email}`}
                    className="inline-flex items-center gap-2 hover:text-[#9CC966] transition-colors break-all text-xs sm:text-sm"
                  >
                    <Mail className="w-4 h-4 text-[#9CC966] shrink-0" aria-hidden="true" />
                    <span>{biz.email}</span>
                  </a>
                </li>
              )}

              <li className="flex items-start gap-2 text-[#F6F8F5]/85 text-xs sm:text-sm">
                <MapPin className="w-4 h-4 text-[#9CC966] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{biz.cityState}</span>
              </li>

              <li className="flex items-center gap-2 text-[#F6F8F5]/85">
                <ShieldCheck
                  className="w-4 h-4 text-[#9CC966] shrink-0"
                  aria-hidden="true"
                />
                <span className="text-xs">
                  Parker &amp; Crew · Central Florida · Free Estimates
                </span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9CC966] font-sans">
              {t.footer.hoursTitle}
            </p>
            <div className="flex items-start gap-2 text-sm text-[#F6F8F5]/90">
              <Clock
                className="w-4 h-4 text-[#9CC966] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p>{biz.operatingHours[language]}</p>
                <p className="text-xs text-[#F6F8F5]/75 mt-1">
                  {language === 'es'
                    ? 'Los estimados y consultas en sitio siempre son gratis.'
                    : 'Estimates and on-site consultations are always free.'}
                </p>
              </div>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-2 text-xs">
              <a
                href={CENFLO_GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#9CC966] hover:text-white transition-colors"
              >
                <span>Google Business</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <span className="text-white/25" aria-hidden="true">
                ·
              </span>
              <a
                href={CENFLO_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-white/85 hover:text-[#9CC966] transition-colors"
              >
                <span>Facebook</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <span className="text-white/25" aria-hidden="true">
                ·
              </span>
              <a
                href={CENFLO_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-white/85 hover:text-[#9CC966] transition-colors"
              >
                <span>Instagram</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9CC966] font-sans">
              {t.footer.navigationTitle}
            </p>
            <ul className="space-y-2 text-sm text-[#F6F8F5]/85">
              <li>
                <a href="#estimator" className="hover:text-[#9CC966] transition-colors">
                  {t.nav.estimator}
                </a>
              </li>
              <li>
                <a href="#schedule" className="hover:text-[#9CC966] transition-colors">
                  {t.nav.schedule}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#9CC966] transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#our-work" className="hover:text-[#9CC966] transition-colors">
                  {t.nav.ourWork}
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#9CC966] transition-colors">
                  {t.nav.reviews}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Service Coverage Card + Interactive CenFlo Location Map */}
        <div className="bg-[#1F221F] border border-[#77A249]/40 rounded-xl overflow-hidden shadow-xl">
          <div className="px-4 sm:px-5 py-3 border-b border-white/12 flex flex-wrap items-center justify-between gap-3 bg-[#191C19]">
            <div className="flex items-center gap-2 text-xs font-semibold text-white">
              <MapPin className="w-4 h-4 text-[#9CC966] shrink-0" aria-hidden="true" />
              <span>
                {t.footer.serviceAreaTitle} · {biz.cityState}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={CENFLO_GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#4F772D] hover:bg-[#3C5C22] border border-[#9CC966]/55 text-white px-3 py-1.5 text-xs font-bold transition-colors"
              >
                <span>{language === 'es' ? 'Ver Perfil Google' : 'Google Business Profile'}</span>
                <ExternalLink className="w-3.5 h-3.5 text-white shrink-0" aria-hidden="true" />
              </a>
              <a
                href={CENFLO_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#9CC966]/50 hover:border-[#9CC966] text-[#9CC966] hover:text-white px-3 py-1.5 text-xs font-semibold transition-colors"
              >
                <span>Facebook</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={CENFLO_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#80B3FF]/45 hover:border-[#80B3FF] text-[#80B3FF] hover:text-white px-3 py-1.5 text-xs font-semibold transition-colors"
              >
                <span>Instagram</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <FooterLocationMap
            language={language}
            businessName={biz.businessName}
            address={biz.cityState}
          />

          <div className="px-4 sm:px-5 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#131513] via-[#1B1E1B] to-[#0B3E8F]/30">
            <div className="space-y-1 max-w-2xl">
              <p className="text-sm font-medium text-white">
                {language === 'es'
                  ? 'Limpieza de terrenos, triturado forestal con tambor, apertura de senderos, drenaje y estanques, Bobcat, demolición y limpieza tras tormentas.'
                  : 'Land clearing, underbrush & forestry drum mulching, trail cutting, drainage installation, dirt & pond work, Bobcat services, bush hogging, demolition & storm clean-up.'}
              </p>
              <p className="text-xs text-[#F6F8F5]/75">
                {language === 'es'
                  ? 'Agenda tu consulta gratuita en el calendario (Lun–Sáb) o llama al (352) 424-0418.'
                  : 'Schedule your free on-site walk-through on the Mon–Sat calendar or call (352) 424-0418.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {cityBadges.map((city) => (
                <span
                  key={city}
                  className="rounded bg-[#151715]/90 border border-[#77A249]/35 px-2.5 py-1 text-xs font-medium text-[#F6F8F5]"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Credits (ONLY company name changed per instructions) + Utility Tools */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-[#9CC966]">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3">
            <p className="text-[#F6F8F5]/85">
              © {new Date().getFullYear()} {biz.businessName}. {footerCopy.rightsReserved[language]}
            </p>
            <a
              href="https://rafaellora.net"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 w-fit rounded-md bg-[#4F772D] hover:bg-[#3C5C22] border border-[#9CC966]/55 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors whitespace-nowrap"
            >
              <span>Designed &amp; Developed By RafaelLora.net</span>
              <ExternalLink className="w-3 h-3 shrink-0 text-white" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {onOpenAdminCms && (
              <button
                type="button"
                onClick={onOpenAdminCms}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#1F221F] hover:bg-[#4F772D] border border-white/15 hover:border-[#9CC966] px-3 py-1.5 text-xs font-semibold text-[#F6F8F5] hover:text-white shadow-sm transition-colors whitespace-nowrap cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Admin CMS</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenOwnerDashboard}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F6F8F5]/85 hover:text-[#9CC966] transition-colors cursor-pointer px-2 py-1"
            >
              <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.footer.ownerAgendaButton}</span>
            </button>

            <button
              type="button"
              onClick={onOpenContractorTool}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F6F8F5]/85 hover:text-[#9CC966] transition-colors cursor-pointer px-2 py-1"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.footer.contractorToolButton}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
