import { getCountries, getCountryCallingCode, type CountryCode } from 'libphonenumber-js/min';

import { VenezuelaFlag } from '@/components/contact/whatsapp-number';

const regionNames = new Intl.DisplayNames('es', { type: 'region' });
const countries = getCountries()
  .map((code) => ({
    code,
    name: regionNames.of(code) ?? code,
    prefix: `+${getCountryCallingCode(code)}`,
  }))
  .sort((a, b) => a.name.localeCompare(b.name, 'es'));

export function PhoneCountrySelect({
  country,
  onChange,
}: {
  country: CountryCode;
  onChange: (country: CountryCode) => void;
}) {
  return (
    <div className="relative flex shrink-0 items-center rounded-xl border border-line bg-ink-950/70 hover:border-line-strong focus-within:border-aqua-400/70 focus-within:ring-2 focus-within:ring-aqua-400/20">
      <span aria-hidden="true" className="pointer-events-none flex items-center gap-1.5 px-2.5 text-xs text-cloud">
        {country === 'VE' ? <VenezuelaFlag /> : <span>{country}</span>}
        +{getCountryCallingCode(country)}
        <svg viewBox="0 0 12 12" fill="none" className="size-3 text-mist">
          <path d="m3 4.5 3 3 3-3" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <select
        aria-label="País y prefijo del WhatsApp"
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        value={country}
        onChange={(event) => {
          const selected = countries.find(({ code }) => code === event.target.value);
          if (selected) onChange(selected.code);
        }}
      >
        {countries.map(({ code, name, prefix }) => (
          <option key={code} value={code}>
            {name} ({prefix})
          </option>
        ))}
      </select>
    </div>
  );
}
