interface RiverMeanderProps {
  size?: number;
  className?: string;
  color?: string;
}

export default function RiverMeander({ size = 80, className = '', color = 'currentColor' }: RiverMeanderProps) {
  return (
    <svg
      width={size}
      height={size / 2}
      viewBox="0 0 80 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 36 C 4 20, 20 20, 20 12 C 20 4, 36 4, 36 12 C 36 28, 52 28, 52 20 C 52 4, 76 4, 76 20"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
