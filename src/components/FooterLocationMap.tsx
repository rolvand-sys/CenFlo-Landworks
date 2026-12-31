import type { Language } from '../data/translations';

const CENFLO_GOOGLE_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2839.3827153750003!2d-82.22689120000001!3d28.343513800000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88c2af08d60f8cfb%3A0xe926dfc0556eb31e!2sCenFlo%20Landworks!5e0!3m2!1sen!2sus!4v1798757667368!5m2!1sen!2sus';

interface FooterLocationMapProps {
  language: Language;
  businessName: string;
  address: string;
}

export function FooterLocationMap({
  language,
  businessName,
  address,
}: FooterLocationMapProps) {
  return (
    <div className="relative bg-[#121512] border-y border-[#77A249]/35">
      <div className="p-2 sm:p-3 bg-gradient-to-br from-[#151715] via-[#1B1F1B] to-[#0B3E8F]/25">
        <div className="overflow-hidden rounded-lg border border-[#77A249]/45 shadow-inner bg-[#121512]">
          <iframe
            src={CENFLO_GOOGLE_EMBED_URL}
            title={
              language === 'es'
                ? `Ubicación en Google Maps de ${businessName} — ${address}`
                : `${businessName} Google Maps location — ${address}`
            }
            className="w-full h-[310px] sm:h-[360px] lg:h-[380px] border-0 block"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>
    </div>
  );
}
