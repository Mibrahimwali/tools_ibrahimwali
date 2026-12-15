import type { Country } from "../../data/countries";
/** Local SVG assets preserve flag detail independently of operating-system emoji fonts. */
export default function CountryFlag({
  country,
  compact = false,
}: {
  country: Country;
  compact?: boolean;
}) {
  return (
    <img
      className={`country-flag${compact ? " country-flag--compact" : ""}`}
      src={`/images/flags/${country.code.toLowerCase()}.svg`}
      alt={`${country.name} flag`}
      width={compact ? 40 : 56}
      height={compact ? 30 : 42}
      decoding="async"
    />
  );
}
