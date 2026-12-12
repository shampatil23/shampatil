interface TechIconProps {
  name: string;
  symbol?: string;
  className?: string;
}

/**
 * Authentic monochrome SVG icons for every technology and skill listed in Sham Patil's resume.
 * Inline vectors ensure crisp retina rendering and zero external asset failures.
 */
export function TechIcon({
  name,
  symbol = '',
  className = 'h-7 w-7',
}: TechIconProps) {
  const key = name.toLowerCase();

  switch (key) {
    case 'java':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9.5 3.5c1.5 1.3-1.2 2.7.5 4.2" />
          <path d="M13.5 3c1.6 1.4-1.3 2.8.5 4.4" />
          <path d="M5.5 10.5h10.5v4.5a4.5 4.5 0 0 1-4.5 4.5H10a4.5 4.5 0 0 1-4.5-4.5v-4.5Z" />
          <path d="M16 11.5h1.75a2.25 2.25 0 0 1 0 4.5H16" />
          <path d="M4.5 21h13" />
        </svg>
      );

    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3c-3.2 0-4.2 1.2-4.2 3.3V9h4.6v1.1H6.8C4.6 10.1 3.5 11.6 3.5 14s1.1 3.9 3.3 3.9H8.5v-2.6c0-1.9 1.4-3 3.3-3h4.5c1.5 0 2.7-1.1 2.7-2.7V6.3C19 4.2 17.4 3 12 3Z" />
          <circle cx="9.8" cy="6.2" r="0.9" fill="currentColor" stroke="none" />
          <path d="M15.5 14.5v3.2c0 2.1-1.6 3.3-4.2 3.3-2.5 0-3.8-1-3.8-3" />
          <path d="M17.2 10.1h.3c2 0 3 1.5 3 3.9s-1 3.9-3.2 3.9h-1.8" />
          <circle cx="14.2" cy="17.8" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'c++':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="12 2.8 20 7.4 20 16.6 12 21.2 4 16.6 4 7.4" />
          <path d="M11.6 9.5a3.2 3.2 0 1 0 0 5" />
          <path d="M13.5 12h2.4M14.7 10.8v2.4M17 12h1.6M17.8 11.2v1.6" />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.7" />
          <path d="M10.5 10.5v5.1c0 1.2-.7 1.9-1.9 1.9-.8 0-1.4-.3-1.8-.9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M17.2 12c-.3-.8-1-1.3-1.9-1.3-1.1 0-1.8.6-1.8 1.5 0 .9.7 1.3 1.8 1.6 1.2.4 2.1.9 2.1 2.1 0 1.2-1 2-2.4 2-1.2 0-2.1-.6-2.5-1.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M6.8 10.8h4.8M9.2 10.8v6.7" />
          <path d="M17.3 12c-.3-.8-1-1.2-1.8-1.2-1 0-1.7.6-1.7 1.4 0 .8.6 1.2 1.7 1.5 1.1.3 2 .8 2 2 0 1.1-.9 1.9-2.2 1.9-1.1 0-1.9-.5-2.3-1.3" />
        </svg>
      );

    case 'sql':
    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7.2" ry="2.8" />
          <path d="M4.8 6v12c0 1.55 3.2 2.8 7.2 2.8s7.2-1.25 7.2-2.8V6" />
          <path d="M4.8 12c0 1.55 3.2 2.8 7.2 2.8s7.2-1.25 7.2-2.8" />
        </svg>
      );

    case 'sqlite':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="10.5" cy="6.2" rx="6.2" ry="2.5" />
          <path d="M4.3 6.2v11.6c0 1.4 2.8 2.5 6.2 2.5 1.1 0 2.1-.1 3-.35" />
          <path d="M4.3 12c0 1.4 2.8 2.5 6.2 2.5" />
          <path d="M16.7 6.2v5.3" />
          <path d="M14.5 19.5c1.5-2.8 3.2-4.8 5.2-6.5-.8 2.8-2.2 5-5.2 6.5Z" />
        </svg>
      );

    case 'dart':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5.5 7.5 11.5 3.5l7.5 7.5v7.5h-7.5L5.5 12.5v-5Z" />
          <path d="M5.5 7.5h7l6.5 6.5" />
          <path d="M8.5 15.5 12 19h5" />
        </svg>
      );

    case 'data structures & algorithms':
    case 'dsa':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="5.5" r="2.2" />
          <circle cx="6.2" cy="14" r="2.2" />
          <circle cx="17.8" cy="14" r="2.2" />
          <circle cx="12" cy="19.5" r="1.8" />
          <path d="M10.5 7.3 7.5 12.1M13.5 7.3l3 4.8M7.8 15.7l2.7 2.5M16.2 15.7l-2.7 2.5" />
        </svg>
      );

    case 'oop':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="4" width="7" height="7" rx="1.5" />
          <rect x="13" y="4" width="7" height="7" rx="1.5" />
          <rect x="8.5" y="13" width="7" height="7" rx="1.5" />
          <path d="M11 7.5h2M7.5 11v2.5h1M16.5 11v2.5h-1" />
        </svg>
      );

    case 'dbms':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
          <line x1="3.5" y1="9.5" x2="20.5" y2="9.5" />
          <line x1="3.5" y1="14.5" x2="20.5" y2="14.5" />
          <line x1="9.5" y1="9.5" x2="9.5" y2="19.5" />
        </svg>
      );

    case 'operating systems':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="6.5" y="6.5" width="11" height="11" rx="2" />
          <rect x="9.8" y="9.8" width="4.4" height="4.4" rx="0.8" />
          <path d="M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3" />
        </svg>
      );

    case 'computer networks':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <ellipse cx="12" cy="12" rx="3.8" ry="8.5" />
          <line x1="3.8" y1="9.5" x2="20.2" y2="9.5" />
          <line x1="3.8" y1="14.5" x2="20.2" y2="14.5" />
        </svg>
      );

    case 'gemini api':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3.2c1.4 4.8 4 7.4 8.8 8.8-4.8 1.4-7.4 4-8.8 8.8-1.4-4.8-4-7.4-8.8-8.8 4.8-1.4 7.4-4 8.8-8.8Z" />
        </svg>
      );

    case 'openai api':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" />
          <path d="M12 3.5a4.5 4.5 0 0 1 4.3 5.8" />
          <path d="M19.4 7.8a4.5 4.5 0 0 1-1.9 6.9" />
          <path d="M19.4 16.2a4.5 4.5 0 0 1-7.4 2" />
          <path d="M12 20.5a4.5 4.5 0 0 1-4.3-5.8" />
          <path d="M4.6 16.2a4.5 4.5 0 0 1 1.9-6.9" />
          <path d="M4.6 7.8a4.5 4.5 0 0 1 7.4-2" />
        </svg>
      );

    case 'groq api':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M13 6.8 8.8 13h3.5l-1 4.2 4.2-6.2H12l1-4.2Z" fill="currentColor" />
        </svg>
      );

    case 'rag':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="6.5" cy="7" r="2" />
          <circle cx="17.5" cy="7" r="2" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <circle cx="6.5" cy="17.5" r="2" />
          <circle cx="17.5" cy="17.5" r="2" />
          <path d="M8.2 8.4 10.3 10.4M15.8 8.4 13.7 10.4M8.2 16.1 10.3 13.8M15.8 16.1 13.7 13.8" />
        </svg>
      );

    case 'pandas':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="5" y="4" width="2.8" height="7" rx="0.8" />
          <rect x="5" y="13.5" width="2.8" height="6.5" rx="0.8" />
          <rect x="10.6" y="4" width="2.8" height="16" rx="0.8" fill="currentColor" />
          <rect x="16.2" y="4" width="2.8" height="6.5" rx="0.8" />
          <rect x="16.2" y="13" width="2.8" height="7" rx="0.8" />
        </svg>
      );

    case 'numpy':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="12 3 20 7.5 20 16.5 12 21 4 16.5 4 7.5" />
          <path d="M12 12 20 7.5M12 12 4 7.5M12 12v9" />
        </svg>
      );

    case 'matplotlib':
    case 'seaborn':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 19.5h16M4 4.5v15" />
          <path d="M7.5 16.5v-4M11.5 16.5V9.5M15.5 16.5v-6M19 16.5V7" />
        </svg>
      );

    case 'jupyter':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="8.5" ry="4.2" />
          <circle cx="17.8" cy="6.2" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="6.2" cy="17.8" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="18.2" cy="17.4" r="1" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'android':
    case 'android sdk':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 15.5a7 7 0 0 1 14 0H5Z" />
          <path d="M8.5 9.2 6.6 6.2" />
          <path d="M15.5 9.2 17.4 6.2" />
          <circle cx="9.4" cy="12.5" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="14.6" cy="12.5" r="0.8" fill="currentColor" stroke="none" />
          <path d="M4.5 18.5h15" />
        </svg>
      );

    case 'flutter':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14.2 3.5 5.2 12.5l2.8 2.8 11.8-11.8h-5.6Z" />
          <path d="M14.2 11.8 9.6 16.4l4.6 4.6h5.6l-4.6-4.6 4.6-4.6h-5.6Z" />
        </svg>
      );

    case 'xml':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="8 7 3.5 12 8 17" />
          <polyline points="16 7 20.5 12 16 17" />
          <line x1="13.5" y1="5.5" x2="10.5" y2="18.5" />
        </svg>
      );

    case 'html':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4.5 3.5h15l-1.4 14.5L12 20.5 5.9 18 4.5 3.5Z" />
          <path d="M15.5 7.5h-7l.4 4h6.2l-.5 4.2L12 16.5l-2.6-.8-.2-1.7" />
        </svg>
      );

    case 'css':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4.5 3.5h15l-1.4 14.5L12 20.5 5.9 18 4.5 3.5Z" />
          <path d="M8.5 7.5h7l-.4 4H9.2" />
          <path d="M15.1 11.5l-.4 4.2L12 16.5l-2.6-.8-.2-1.7" />
        </svg>
      );

    case 'rest apis':
    case 'api integration':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7.5 6.5h-2a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2" />
          <path d="M16.5 6.5h2a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-2" />
          <path d="M8 10h8M13.5 7.5 16 10l-2.5 2.5M16 14H8M10.5 11.5 8 14l2.5 2.5" />
        </svg>
      );

    case 'firebase':
    case 'firebase auth':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5.2 17.6 8 4.2l4 7.3L16.3 6.8l2.5 10.8L12 21.2 5.2 17.6Z" />
          <path d="M5.2 17.6 12 11.5l6.8 6.1" />
        </svg>
      );

    case 'firebase realtime db':
    case 'firebase realtime database':
    case 'realtime db':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="2.6" />
          <path d="M5 6v5.5c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6" />
          <path d="M5 11.5v5.5c0 1.4 3.1 2.6 7 2.6" />
          <path d="M16.5 14.5 14 18h3l-2 3" />
        </svg>
      );

    case 'firestore':
    case 'cloud firestore':
    case 'firebase firestore':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="12 3.5 20 7.5 12 11.5 4 7.5" />
          <polyline points="4 12 12 16 20 12" />
          <polyline points="4 16.5 12 20.5 20 16.5" />
        </svg>
      );

    case 'cloud functions':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7.5 17.5h9.5a3.5 3.5 0 0 0 .6-6.95A5 5 0 0 0 8 9.2a3.8 3.8 0 0 0-.5 8.3Z" />
          <path d="M12.6 10.5 10.2 14h2.4l-1.1 3.5 3.3-4.3h-2.4l.2-2.7Z" fill="currentColor" />
        </svg>
      );

    case 'fcm':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 10a6 6 0 1 0-12 0c0 5-2 6.5-2 6.5h16s-2-1.5-2-6.5Z" />
          <path d="M10.3 19.5a2 2 0 0 0 3.4 0" />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4.8" y="4.8" width="14.4" height="14.4" rx="2.5" transform="rotate(45 12 12)" />
          <circle cx="12" cy="9" r="1.3" fill="currentColor" stroke="none" />
          <circle cx="12" cy="15.5" r="1.3" fill="currentColor" stroke="none" />
          <circle cx="15.2" cy="12.2" r="1.3" fill="currentColor" stroke="none" />
          <path d="M12 10.3v3.9M12.8 9.8l1.6 1.6" />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
        </svg>
      );

    case 'postman':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M16.2 7.8 9.5 11.4l2.4 1.1 1.1 2.4 3.2-7.1Z" />
          <path d="M8.5 15.5 11 13" />
        </svg>
      );

    case 'android studio':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="6.5" r="2" />
          <path d="M11 8.4 5.8 19.5" />
          <path d="M13 8.4 18.2 19.5" />
          <path d="M7.2 15.2c3.2 1.2 6.4 1.2 9.6 0" />
        </svg>
      );

    case 'cursor':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5.5 4.2 18.8 11l-6.1 1.7-2.2 6.1L5.5 4.2Z" />
        </svg>
      );

    case 'google antigravity':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4.5 18.5 12 4.5l7.5 14" />
          <path d="M8 13.8c2.6-1.4 5.4-1.4 8 0" />
          <circle cx="12" cy="17.5" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      );

    default:
      return (
        <span
          aria-hidden="true"
          className="font-mono text-xs font-bold tracking-tight text-current"
        >
          {symbol || name.slice(0, 2).toUpperCase()}
        </span>
      );
  }
}
