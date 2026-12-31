interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
}

export function BrandMark({ size = 'md', variant = 'dark' }: BrandMarkProps) {
  const dimensions =
    size === 'sm'
      ? 'w-11 h-11 rounded-md'
      : size === 'lg'
        ? 'w-16 h-16 rounded-lg'
        : 'w-12 h-12 sm:w-14 sm:h-14 rounded-lg';

  const border =
    variant === 'light'
      ? 'bg-white border-[#4F772D]/65'
      : 'bg-white border-[#77A249]/75';

  return (
    <span
      className={`inline-flex flex-col items-center justify-center ${dimensions} ${border} border-2 shadow-sm shrink-0 select-none relative overflow-hidden`}
      aria-hidden="true"
    >
      <img
        src="./assets/cenflo/favicon.png"
        alt="CenFlo Landworks"
        className="w-full h-full object-contain p-0.5"
      />
    </span>
  );
}
