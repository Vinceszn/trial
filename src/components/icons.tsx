import * as React from 'react';

export const ChartIcon = (props: React.SVGProps<SVGSVGElement>) => (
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
    <path d="M10 2.21C5.5 2.21 2 6.16 2 11.05c0 4.9 3.5 8.84 8 8.84s8-3.95 8-8.84c0-2.2-.7-4.25-2.1-5.5" />
    <path d="M14 11.05a2 2 0 1 0-4 0 2 2 0 0 0 4 0Z" />
    <path d="M15.9 2.1a1 1 0 0 1 .9 1.28c-1.3 4.4-4.8 7.63-9.2 8.78" />
  </svg>
);

export const DefiIcon = (props: React.SVGProps<SVGSVGElement>) => (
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
      <path d="M12 2l-2 2-2-2" />
      <path d="M12 22l2-2 2 2" />
      <path d="M22 12l-2-2 2-2" />
      <path d="M2 12l2 2-2 2" />
      <path d="M12 6V2" />
      <path d="M12 22v-4" />
      <path d="M18 12h4" />
      <path d="M2 12h4" />
      <path d="M16 16l4 4" />
      <path d="M4 4l4 4" />
      <path d="M16 8l4-4" />
      <path d="M4 20l4-4" />
    </svg>
  );

  export const DataAnalyticsIcon = (props: React.SVGProps<SVGSVGElement>) => (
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
      <path d="M12 2v20" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  );
