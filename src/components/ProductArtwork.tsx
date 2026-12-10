import { ArtworkKey } from '../types/shop';

interface ProductArtworkProps {
  artworkKey: ArtworkKey;
  className?: string;
}

export function ProductArtwork({ artworkKey, className = 'w-24 h-24' }: ProductArtworkProps) {
  switch (artworkKey) {
    case 'avocados':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <ellipse cx="48" cy="64" rx="26" ry="34" fill="#2D5A27" transform="rotate(-12 48 64)" />
          <ellipse cx="74" cy="66" rx="22" ry="30" fill="#174C32" transform="rotate(14 74 66)" />
          <ellipse cx="74" cy="66" rx="16" ry="23" fill="#C9E265" transform="rotate(14 74 66)" />
          <circle cx="75" cy="72" r="9" fill="#7C4D2B" />
          <circle cx="72" cy="69" r="3" fill="#A06B43" />
        </svg>
      );
    case 'spinach':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect x="26" y="20" width="68" height="82" rx="12" fill="#E8F5E9" stroke="#174C32" strokeWidth="3" />
          <path d="M26 36h68" stroke="#174C32" strokeWidth="2.5" />
          <path d="M60 88c-16-8-22-26-14-38 7-10 14-10 14-10s7 0 14 10c8 12 2 30-14 38z" fill="#2E7D32" />
          <path d="M60 44v44M60 60l-8-7M60 70l9-7" stroke="#A5D6A7" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'milk':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <path d="M48 18h24v12l12 18v52a8 8 0 0 1-8 8H44a8 8 0 0 1-8-8V48l12-18V18z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <rect x="45" y="13" width="30" height="8" rx="3" fill="#174C32" />
          <rect x="40" y="56" width="40" height="30" rx="4" fill="#F9D949" />
          <text x="60" y="75" textAnchor="middle" fontSize="11" fontWeight="700" fill="#174C32">MILK</text>
        </svg>
      );
    case 'yogurt':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect x="30" y="34" width="60" height="66" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <rect x="26" y="24" width="68" height="14" rx="5" fill="#174C32" />
          <rect x="36" y="52" width="48" height="28" rx="5" fill="#EEF6EE" />
          <circle cx="60" cy="66" r="8" fill="#16A34A" />
        </svg>
      );
    case 'chips':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect x="28" y="20" width="64" height="82" rx="10" fill="#F9D949" stroke="#D9B41E" strokeWidth="3" />
          <circle cx="60" cy="58" r="18" fill="#FFFFFF" />
          <ellipse cx="60" cy="58" rx="11" ry="8" fill="#F59E0B" />
          <path d="M36 88h48" stroke="#174C32" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'almonds':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect x="32" y="28" width="56" height="72" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
          <rect x="36" y="18" width="48" height="12" rx="4" fill="#78350F" />
          <ellipse cx="48" cy="56" rx="7" ry="11" fill="#92400E" transform="rotate(20 48 56)" />
          <ellipse cx="68" cy="54" rx="7" ry="11" fill="#B45309" transform="rotate(-18 68 54)" />
          <ellipse cx="58" cy="76" rx="7" ry="11" fill="#78350F" transform="rotate(10 58 76)" />
        </svg>
      );
    case 'blood-orange':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect x="24" y="24" width="34" height="74" rx="8" fill="#DC2626" />
          <rect x="62" y="28" width="34" height="70" rx="8" fill="#EA580C" />
          <rect x="27" y="19" width="28" height="5" rx="2" fill="#CBD5E1" />
          <rect x="65" y="23" width="28" height="5" rx="2" fill="#CBD5E1" />
          <circle cx="41" cy="56" r="10" fill="#F9D949" />
          <circle cx="79" cy="60" r="10" fill="#FED7AA" />
        </svg>
      );
    case 'cold-brew':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <path d="M48 16h24v14l10 14v56a6 6 0 0 1-6 6H44a6 6 0 0 1-6-6V44l10-14V16z" fill="#3E2723" />
          <rect x="46" y="11" width="28" height="7" rx="2" fill="#F9D949" />
          <rect x="42" y="52" width="36" height="30" rx="4" fill="#FFFBEB" />
          <circle cx="60" cy="67" r="7" fill="#174C32" />
        </svg>
      );
    case 'sourdough':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <path d="M22 76c0-24 17-40 38-40s38 16 38 40c0 10-8 16-18 16H40c-10 0-18-6-18-16z" fill="#B45309" />
          <path d="M38 48c10-5 24-5 34 0M44 60c8-4 20-4 28 0" stroke="#FDE68A" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'croissant':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <path d="M20 74c8-22 24-34 40-34s32 12 40 34c-6 8-16 10-24 6-6-4-10-4-16-4s-10 0-16 4c-8 4-18 2-24-6z" fill="#D97706" />
          <path d="M46 42l-4 32M74 42l4 32M60 40v34" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'hand-wash':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <path d="M56 16h20v6H62v8h-6V16z" fill="#174C32" />
          <rect x="36" y="34" width="48" height="68" rx="12" fill="#A7F3D0" stroke="#174C32" strokeWidth="2.5" />
          <rect x="44" y="52" width="32" height="32" rx="5" fill="#FFFFFF" />
          <path d="M60 60c4 5 6 8 6 11a6 6 0 1 1-12 0c0-3 2-6 6-11z" fill="#16A34A" />
        </svg>
      );
    case 'sunscreen':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <path d="M36 22h48l-6 66H42L36 22z" fill="#F9D949" stroke="#174C32" strokeWidth="2.5" />
          <rect x="46" y="88" width="28" height="12" rx="3" fill="#174C32" />
          <circle cx="60" cy="52" r="12" fill="#FFFFFF" />
          <text x="60" y="56" textAnchor="middle" fontSize="10" fontWeight="800" fill="#174C32">50+</text>
        </svg>
      );
    case 'dish-liquid':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect x="52" y="16" width="16" height="14" rx="3" fill="#F9D949" />
          <path d="M44 30h32l10 22v44a8 8 0 0 1-8 8H42a8 8 0 0 1-8-8V52l10-22z" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2.5" />
          <circle cx="60" cy="66" r="12" fill="#FACC15" />
        </svg>
      );
    case 'laundry-pods':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect x="24" y="34" width="72" height="64" rx="12" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          <rect x="20" y="24" width="80" height="14" rx="6" fill="#174C32" />
          <circle cx="50" cy="66" r="10" fill="#38BDF8" />
          <circle cx="70" cy="66" r="10" fill="#16A34A" />
        </svg>
      );
    case 'ramen':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <path d="M22 56h76c0 24-16 40-38 40S22 80 22 56z" fill="#174C32" />
          <path d="M30 56c6-12 54-12 60 0" fill="#F9D949" />
          <circle cx="48" cy="48" r="8" fill="#FFFFFF" />
          <circle cx="48" cy="48" r="4" fill="#F59E0B" />
          <path d="M62 28l34-8M64 34l34-4" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'oat-cups':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <path d="M32 38h56l-8 60H40L32 38z" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
          <rect x="28" y="28" width="64" height="12" rx="4" fill="#174C32" />
          <circle cx="60" cy="66" r="12" fill="#FFFFFF" />
          <ellipse cx="60" cy="66" rx="6" ry="4" fill="#B45309" />
        </svg>
      );
  }
}
