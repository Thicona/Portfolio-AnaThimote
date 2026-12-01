export function SunLogo({ className = "w-9 h-9" }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://w3.org"
      className={className}
      role="img"
      aria-label="Logo de sol ilustrado de Ana Julia Thimote"
    >
      {/* Raios principais pontiagudos */}
      <path
        d="M50 4L55 26L45 26L50 4Z"
        fill="currentColor"
      />
      <path
        d="M50 96L55 74L45 74L50 96Z"
        fill="currentColor"
      />
      <path
        d="M4 50L26 45L26 55L4 50Z"
        fill="currentColor"
      />
      <path
        d="M96 50L74 45L74 55L96 50Z"
        fill="currentColor"
      />

      {/* Raios diagonais ondulados */}
      <path
        d="M17 17C25 22 30 27 34 34C27 30 22 25 17 17Z"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="currentColor"
      />
      <path
        d="M83 17C75 22 70 27 66 34C73 30 78 25 83 17Z"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="currentColor"
      />
      <path
        d="M17 83C25 78 30 73 34 66C27 70 22 75 17 83Z"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="currentColor"
      />
      <path
        d="M83 83C75 78 70 73 66 66C73 70 78 75 83 83Z"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="currentColor"
      />

      {/* Raios intermediários finos */}
      <path d="M33 10L39 27" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M67 10L61 27" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M33 90L39 73" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M67 90L61 73" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M10 33L27 39" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M90 33L73 39" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M10 67L27 61" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M90 67L73 61" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />

      {/* Núcleo do sol com hachura estilo xilogravura */}
      <circle
        cx="50"
        cy="50"
        r="17"
        fill="var(--color-bg)"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        d="M54 35C61 38 64 46 62 55C60 61 54 65 47 65C53 62 57 56 57 49C57 43 55 38 54 35Z"
        fill="currentColor"
      />
    </svg>
  );
}
