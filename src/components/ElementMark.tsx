import type { ElementKey } from '@/content/festival';

// Official bespoke ELEMENTA brand-book marks:
// Agua (3 waves), Tierra (4 bars), Fuego (double chevron), Aire (split circle).
export default function ElementMark({
  element,
  className = 'el-ico',
}: {
  element: ElementKey;
  className?: string;
}) {
  if (element === 'agua') {
    return (
      <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M5 13c5-4.5 9-4.5 14 0s9 4.5 14 0 6-4.5 10 0"
          stroke="currentColor"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <path
          d="M5 24c5-4.5 9-4.5 14 0s9 4.5 14 0 6-4.5 10 0"
          stroke="currentColor"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <path
          d="M5 35c5-4.5 9-4.5 14 0s9 4.5 14 0 6-4.5 10 0"
          stroke="currentColor"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (element === 'tierra') {
    return (
      <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="6" y="7" width="36" height="5" rx="2.5" fill="currentColor" />
        <rect x="6" y="16.5" width="36" height="5" rx="2.5" fill="currentColor" />
        <rect x="6" y="26" width="36" height="5" rx="2.5" fill="currentColor" />
        <rect x="6" y="35.5" width="36" height="5" rx="2.5" fill="currentColor" />
      </svg>
    );
  }
  if (element === 'fuego') {
    return (
      <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M8 38L24 10L40 38"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16.5 38L24 24L31.5 38"
          stroke="currentColor"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M19 9.5A15.5 15.5 0 0 0 19 38.5"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M29 9.5A15.5 15.5 0 0 1 29 38.5"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}
