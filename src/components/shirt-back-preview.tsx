/** Live preview of the back of the shirt with name and number. */
export function ShirtBackPreview({
  body,
  ink,
  name,
  number,
}: {
  body: string;
  ink: string;
  name: string;
  number: string;
}) {
  const displayName = name.trim() || "YOUR NAME";
  const displayNumber = number === "" ? "00" : number;
  const nameSize = displayName.length > 9 ? 26 : 32;
  return (
    <figure className="bg-mist p-4">
      <svg viewBox="0 0 600 560" role="img" aria-label={`Preview of shirt back: ${displayName}, number ${displayNumber}`} className="mx-auto w-full max-w-sm">
        <path
          d="M250 40 L180 58 L90 130 L135 205 L185 175 L185 520 L415 520 L415 175 L465 205 L510 130 L420 58 L350 40 Q300 62 250 40 Z"
          fill={body}
          stroke="#8E8E8C"
          strokeWidth="3"
        />
        <path d="M246 41 Q300 18 354 41 L360 62 Q300 84 240 62 Z" fill={body} stroke="#8E8E8C" strokeWidth="3" strokeLinejoin="round" />
        <text
          x="300"
          y="190"
          textAnchor="middle"
          fill={ink}
          fontFamily="var(--font-oswald), Impact, sans-serif"
          fontWeight="700"
          fontSize={nameSize}
          letterSpacing="3"
          opacity={name.trim() ? 1 : 0.35}
        >
          {displayName}
        </text>
        <text
          x="300"
          y="380"
          textAnchor="middle"
          fill={ink}
          fontFamily="var(--font-oswald), Impact, sans-serif"
          fontWeight="700"
          fontSize="170"
          opacity={number === "" ? 0.35 : 1}
        >
          {displayNumber}
        </text>
      </svg>
      <figcaption className="mt-2 text-center text-xs font-semibold uppercase tracking-wider text-steel">Back preview</figcaption>
    </figure>
  );
}
