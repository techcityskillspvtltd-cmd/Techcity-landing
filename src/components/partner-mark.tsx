/* eslint-disable @next/next/no-img-element -- local, pre-trimmed logo files */
import "./partner-mark.css";

/*
 * A partner's logo, or, until its logo file arrives, its short name set as a
 * quiet wordmark (Inter, navy, tight tracking) so the tile still reads as a
 * designed logo rather than a gap. Sits inside whatever tile the caller draws.
 */
export function PartnerMark({
  src,
  name,
  short,
  alt = "",
}: {
  src?: string;
  name: string;
  short?: string;
  /** Alt text for the image; empty when the name is printed beside it. */
  alt?: string;
}) {
  if (src) return <img src={src} alt={alt} loading="lazy" decoding="async" />;
  const word = short ?? name;
  return (
    <span className="partner-mark" data-long={word.length > 10 || undefined} role={alt ? "img" : undefined} aria-label={alt || undefined}>
      {word}
    </span>
  );
}
