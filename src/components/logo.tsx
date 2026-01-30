import { cn } from "@/lib/utils";

const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cn("h-6 w-6", className)}
    {...props}
  >
    <title>Malayalam Mastery Logo</title>
    <path d="M5 15.5c0-2.5 2-4.5 4.5-4.5s4.5 2 4.5 4.5v0" />
    <path d="M14 15.5V10c0-2.8-2.2-5-5-5s-5 2.2-5 5" />
    <path d="M14 10c2.8 0 5-2.2 5-5s-2.2-5-5-5" transform="translate(0, 5.5) scale(1, -1) translate(0, -5.5)" />
    <path d="M14 10a5 5 0 0 0 5 5h.5" />
  </svg>
);

export default Logo;
