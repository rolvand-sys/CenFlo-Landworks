import { Award, ExternalLink, Globe, MapPin, MessageSquare, Quote, ShieldCheck, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';
import {
  CENFLO_FACEBOOK_URL,
  CENFLO_GOOGLE_PROFILE_URL,
  CENFLO_INSTAGRAM_URL,
} from '../data/defaultCms';

export function ReviewsSection() {
  const { language, t } = useLanguage();
  const { cms } = useCms();
  const sec = cms.sections.reviews;
  const rating = cms.business.googleRating || 5.0;
  const filledStars = Math.round(rating);
  const hasReviews = cms.reviews.length > 0;

  return (
    <section
      id="reviews"
      className="wood-grain-band text-[#F6F8F5] py-16 sm:py-22 border-b border-[#77A249]/45"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs sm:text-sm font-semibold text-[#9CC966] uppercase tracking-wider font-sans">
              {sec.kicker[language]}
            </p>
            <h2
              className="font-display font-bold tracking-tight text-3xl sm:text-4xl lg:text-[2.75rem] text-white leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              {sec.title[language]}
            </h2>
            <p className="text-sm sm:text-base text-[#F6F8F5]/88 leading-relaxed">
              {sec.subtitle[language]}
            </p>
          </div>

          {cms.business.googleReviewCount > 0 && (
            <div className="bg-[#1F221F] border border-[#77A249]/55 rounded-xl px-5 py-4 flex items-center gap-4 shrink-0 self-start md:self-auto shadow-lg">
              <div>
                <p className="font-display font-bold text-3xl text-[#9CC966] leading-none tabular-nums">
                  {rating.toFixed(1)}
                </p>
                <div className="flex items-center gap-0.5 mt-1" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star
                      key={idx}
                      className={`w-3.5 h-3.5 ${
                        idx < filledStars
                          ? 'fill-current text-[#9CC966]'
                          : 'text-white/30'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className="border-l border-white/15 pl-4 text-xs">
                <p className="font-semibold text-white">
                  {cms.reviews.length} {language === 'es' ? 'Reseñas Verificadas' : 'Verified Reviews'}
                </p>
                <p className="text-[#80B3FF] mt-0.5">
                  Dade City · Central Florida
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Verified Reviews Grid (6 Reviews — No Dates Shown) */}
        {hasReviews ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cms.reviews.map((review) => {
              const text = language === 'es' ? review.textEs : review.textEn;
              const loc =
                review.locationEn || review.locationEs
                  ? language === 'es'
                    ? review.locationEs
                    : review.locationEn
                  : review.location;
              const serviceLabel =
                language === 'es' ? review.serviceEs : review.serviceEn;
              const cardStars = Math.max(1, Math.min(5, review.rating || 5));

              return (
                <article
                  key={review.id}
                  className="bg-[#1F221F] border border-white/12 hover:border-[#77A249]/80 transition-colors rounded-xl p-6 flex flex-col justify-between gap-5 shadow-md"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`${cardStars} out of 5 stars`}
                      >
                        {[0, 1, 2, 3, 4].map((i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < cardStars
                                ? 'fill-current text-[#9CC966]'
                                : 'text-white/25'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>

                      <span className="text-[11px] font-medium text-[#80B3FF]">
                        {serviceLabel || t.reviews.googleBadge}
                      </span>
                    </div>

                    <div className="relative">
                      <Quote
                        className="w-5 h-5 text-[#77A249] mb-2"
                        aria-hidden="true"
                      />
                      <p className="text-sm text-[#F6F8F5]/92 leading-relaxed">{text}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/12 flex items-center justify-between gap-2 text-xs">
                    <div>
                      <p className="font-semibold text-white">{review.author}</p>
                      <p className="text-[#F6F8F5]/75 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-[#9CC966]" aria-hidden="true" />
                        <span>{loc}</span>
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="bg-[#1F221F] border border-[#77A249]/45 rounded-xl p-5 flex items-start gap-3.5 shadow-md">
                <div className="w-10 h-10 rounded-lg bg-[#4F772D]/25 border border-[#77A249]/45 text-[#9CC966] flex items-center justify-center shrink-0">
                  <Star className="w-5 h-5 fill-current" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display font-bold text-xl text-white">5.0★ Google</p>
                  <p className="text-xs text-[#9CC966] mt-0.5">
                    {language === 'es'
                      ? 'Reseñas verificadas locales'
                      : 'Verified local client ratings'}
                  </p>
                </div>
              </div>

              <div className="bg-[#1F221F] border border-[#77A249]/45 rounded-xl p-5 flex items-start gap-3.5 shadow-md">
                <div className="w-10 h-10 rounded-lg bg-[#4F772D]/25 border border-[#77A249]/45 text-[#9CC966] flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display font-bold text-xl text-white">
                    {language === 'es' ? 'Florida Central' : 'Central Florida'}
                  </p>
                  <p className="text-xs text-[#F6F8F5]/80 mt-0.5">
                    {language === 'es'
                      ? 'Maquinaria pesada y puntualidad'
                      : 'Commercial Fleet · Fair & Reliable'}
                  </p>
                </div>
              </div>

              <div className="bg-[#1F221F] border border-[#77A249]/45 rounded-xl p-5 flex items-start gap-3.5 shadow-md">
                <div className="w-10 h-10 rounded-lg bg-[#4F772D]/25 border border-[#77A249]/45 text-[#9CC966] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display font-bold text-xl text-white">
                    {language === 'es' ? '6 Condados' : '6-County Coverage'}
                  </p>
                  <p className="text-xs text-[#F6F8F5]/80 mt-0.5">
                    {language === 'es'
                      ? 'Pasco, Hillsborough, Hernando y más'
                      : 'Pasco, Hillsborough, Hernando & more'}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <a
                href={CENFLO_GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#1F221F] border border-white/15 hover:border-[#9CC966] rounded-xl p-6 flex flex-col justify-between gap-6 transition-colors shadow-md"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-lg bg-[#4F772D] text-white flex items-center justify-center">
                    <Globe className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-xl text-white">
                      Google Business Profile
                    </h3>
                    <p className="text-sm text-[#F6F8F5]/85 leading-relaxed">
                      {language === 'es'
                        ? 'Lee nuestras reseñas verificadas directamente en Google o comparte tu experiencia tras nuestro trabajo en tu propiedad.'
                        : 'Read our verified customer reviews directly on Google Business or leave feedback after we complete your project.'}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9CC966] group-hover:text-white transition-colors">
                  <span>{language === 'es' ? 'Abrir Perfil en Google' : 'Open Google Profile'}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </span>
              </a>

              <a
                href={CENFLO_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#1F221F] border border-white/15 hover:border-[#9CC966] rounded-xl p-6 flex flex-col justify-between gap-6 transition-colors shadow-md"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-lg bg-[#4F772D] text-white flex items-center justify-center">
                    <MessageSquare className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-xl text-white">
                      Facebook
                    </h3>
                    <p className="text-sm text-[#F6F8F5]/85 leading-relaxed">
                      {language === 'es'
                        ? 'Visita la página oficial de CenFlo Landworks en Facebook para actualizaciones, fotos o enviarnos un mensaje.'
                        : 'Visit CenFlo Landworks on Facebook for job updates, community feedback, or to send us a direct message.'}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9CC966] group-hover:text-white transition-colors">
                  <span>{language === 'es' ? 'Visitar Facebook' : 'Visit Facebook Page'}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        )}

        {/* External Profile Links Bar */}
        <div className="bg-[#1F221F] border border-[#77A249]/45 rounded-xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-white">{sec.leaveReviewNote[language]}</p>
            <p className="text-sm text-[#F6F8F5]/85 leading-relaxed">
              {language === 'es'
                ? 'Sirviendo a propietarios, fincas y comercios en Pasco, Hillsborough, Hernando, Citrus, Sumter y Polk County.'
                : 'Serving landowners, homesteads, and builders across Pasco, Hillsborough, Hernando, Citrus, Sumter & Polk Counties.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={CENFLO_GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#4F772D] hover:bg-[#3C5C22] border border-[#9CC966]/55 text-white px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap"
            >
              <span>Google Business</span>
              <ExternalLink className="w-3.5 h-3.5 text-white shrink-0" aria-hidden="true" />
            </a>
            <a
              href={CENFLO_FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#9CC966]/55 hover:border-[#9CC966] text-[#9CC966] hover:text-white px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <span>Facebook</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={CENFLO_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#80B3FF]/45 hover:border-[#80B3FF] text-[#80B3FF] hover:text-white px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <span>Instagram</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
