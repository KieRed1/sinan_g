import React from 'react';
import { ServiceId } from '../data/sinanData';

export const ServiceIcon: React.FC<{ id: ServiceId; className?: string }> = ({
  id,
  className = 'w-7 h-7',
}) => {
  switch (id) {
    case 'graphic-design':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2.5C6.75 2.5 2.5 6.45 2.5 11.4c0 3.2 2.15 5.4 5.15 5.4.95 0 1.55.55 1.55 1.35 0 .4-.15.8-.3 1.15-.3.7.25 1.7 1.35 1.7C16.9 21 21.5 16.85 21.5 11.5 21.5 6.3 17.25 2.5 12 2.5ZM6.7 11.4a1.35 1.35 0 1 1 0-2.7 1.35 1.35 0 0 1 0 2.7Zm2.6-4.1a1.35 1.35 0 1 1 0-2.7 1.35 1.35 0 0 1 0 2.7Zm5.4 0a1.35 1.35 0 1 1 0-2.7 1.35 1.35 0 0 1 0 2.7Zm2.7 4.2a1.35 1.35 0 1 1 0-2.7 1.35 1.35 0 0 1 0 2.7Z" />
        </svg>
      );
    case 'document-prep':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8l-5.5-5.5Z" />
          <path d="M14 2.5V8h5.5" />
          <path d="M8.5 12h7" />
          <path d="M8.5 15.5h7" />
          <path d="M8.5 19h4.5" />
        </svg>
      );
    case 'printing-services':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M7 3.5A1.5 1.5 0 0 1 8.5 2h7A1.5 1.5 0 0 1 17 3.5V7H7V3.5Z" />
          <path d="M5 8.5h14A3 3 0 0 1 22 11.5v4A2.5 2.5 0 0 1 19.5 18H18v2.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20.5V18H4.5A2.5 2.5 0 0 1 2 15.5v-4a3 3 0 0 1 3-3Zm3 6.5v5h8v-5H8Zm10-3a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
        </svg>
      );
    case 'banner-design':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M4 5h16" />
          <path d="M7 5v11.5l5-2.5 5 2.5V5" fill="currentColor" fillOpacity="0.22" />
          <path d="M7 5v12.5l5-2.6 5 2.6V5" />
          <path d="M19 3.5v17" />
        </svg>
      );
    case 'remote-design':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M21 4.5 3.5 11.3c-1.1.4-1.1 1.1-.2 1.4l4.5 1.4 10.3-6.5c.5-.3.9-.1.5.2l-8.4 7.5-.3 4.5c.5 0 .7-.2 1-.5l2.2-2.1 4.6 3.4c.8.5 1.4.2 1.7-.8L22 5.6c.3-1.2-.4-1.7-1-.1Z" />
        </svg>
      );
  }
};

export const HandshakeEmblem: React.FC<{ className?: string }> = ({
  className = 'w-14 h-12',
}) => (
  <svg viewBox="0 0 64 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M7 18.5 16.5 11l8 6.5L32 12l8.5 5.5 7.5-6.5 9 7.5-9.5 11.5-4.5-3.5-2.5 3 2.5 2.5c1.2 1.2-.5 3.3-2 2.2l-3-2.5-2.5 2.8c1.1 1.1-.6 3.2-2.1 2l-3.4-2.8-2.4 2.5c-1.5 1.5-3.8-.5-2.5-2.2l-2.3-1.8c-1.5 1.5-3.9-.5-2.4-2.3L7 18.5Z"
      fill="url(#sinanGoldGrad)"
      stroke="#9E7328"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M20 26.5 26 21l4.5 3.5c1.5 1.2 3.3 1.1 4.6-.2l3.4-3.3"
      stroke="#784E14"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <defs>
      <linearGradient id="sinanGoldGrad" x1="7" y1="11" x2="57" y2="38" gradientUnits="userSpaceOnUse">
        <stop stopColor="#E9CC8E" />
        <stop offset="0.55" stopColor="#C99B48" />
        <stop offset="1" stopColor="#9C6E25" />
      </linearGradient>
    </defs>
  </svg>
);
