import type { ElementKey } from '@/content/festival';

// Official bespoke ELEMENTA brand-book marks aligned to the 4 element tiles:
// Agua (3 smooth waves), Tierra (4 pill bars), Fuego (parallel double chevron), Aire (split circle).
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
          d="M7 14.5C12.5 9.5 18.5 9.5 24 14.5C29.5 19.5 35.5 19.5 41 14.5"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M7 24C12.5 19 18.5 19 24 24C29.5 29 35.5 29 41 24"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M7 33.5C12.5 28.5 18.5 28.5 24 33.5C29.5 38.5 35.5 38.5 41 33.5"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (element === 'tierra') {
    return (
      <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="7" y="10" width="34" height="3.8" rx="1.9" fill="currentColor" />
        <rect x="7" y="18.1" width="34" height="3.8" rx="1.9" fill="currentColor" />
        <rect x="7" y="26.2" width="34" height="3.8" rx="1.9" fill="currentColor" />
        <rect x="7" y="34.3" width="34" height="3.8" rx="1.9" fill="currentColor" />
      </svg>
    );
  }
  if (element === 'fuego') {
    return (
      <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M8.5 37.5L24 11L39.5 37.5"
          stroke="currentColor"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 37.5L24 23.8L32 37.5"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M19.5 8.8A16 16 0 0 0 19.5 39.2"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M28.5 8.8A16 16 0 0 1 28.5 39.2"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
