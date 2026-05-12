import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22c-2 0-3-1-3-3 0-1.28.6-2.4 1.5-3.1-1.1.4-2.5.4-3.5-.2-2.3-1.4-3.5-4-3.5-7.2C3.5 5.2 6.3 3 12 3s8.5 2.2 8.5 8.5c0 3.2-1.2 5.8-3.5 7.2-1 .6-2.4.6-3.5.2.9.7 1.5 1.8 1.5 3.1 0 2-1 3-3 3z" />
      <path d="M12 3v1" />
      <path d="M12 18v1" />
    </svg>
  );
}
