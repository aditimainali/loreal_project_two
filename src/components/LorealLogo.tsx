interface LorealLogoProps {
  className?: string;
}

export function LorealLogo({className = ''}: LorealLogoProps) {
  return (
    <svg
      viewBox="0 0 212 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="L'Oréal Paris"
    >
      <text
        x="0"
        y="22"
        fill="currentColor"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="24"
        fontWeight="600"
        letterSpacing="0.22em"
      >
        L’ORÉAL
      </text>
      <text
        x="1"
        y="34"
        fill="#B5945B"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontSize="8.5"
        fontWeight="600"
        letterSpacing="0.38em"
      >
        PARIS
      </text>
    </svg>
  );
}
