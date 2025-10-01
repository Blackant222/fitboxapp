import type { LucideProps } from "lucide-react";

export const Icons = {
  logo: (props: LucideProps) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 6h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2" />
      <path d="M10 18H8a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2" />
      <path d="M15 6V5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v1" />
      <path d="M15 18v1a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-1" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
    </svg>
  ),
};
