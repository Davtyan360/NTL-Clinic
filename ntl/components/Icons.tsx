const P = {
  phone: "M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z",
  heart: "M12 21s-7-4.35-9.5-8.5C.6 9.3 2.4 5 6.5 5c2 0 3.6 1.1 5.5 3 1.9-1.9 3.5-3 5.5-3 4.1 0 5.9 4.3 4 7.5C19 16.65 12 21 12 21z",
  facebook: "M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H7v4h2v7h4v-7h3l1-4h-4V9c0-.6.4-1 1-1z",
};

type IconProps = { className?: string };

export const PhoneIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className}><path d={P.phone} /></svg>
);
export const HeartIcon = () => (<svg viewBox="0 0 24 24" aria-hidden="true"><path d={P.heart} /></svg>);
export const FacebookIcon = () => (<svg viewBox="0 0 24 24" aria-hidden="true"><path d={P.facebook} /></svg>);

export const PinIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg>
);
export const ClockIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
);

/** Service icons (stroke style) */
export const serviceIcons = [
  <path key="1" d="M7 3c-2.5 0-4 2-4 4.5 0 3 1.5 4.5 2 7.5.4 2.6 1 6 2.5 6s1.8-3 2.5-5.5c.3-1 .7-1.5 2-1.5s1.7.5 2 1.5c.7 2.5 1 5.5 2.5 5.5s2.1-3.4 2.5-6c.5-3 2-4.5 2-7.5C21 5 19.5 3 17 3c-2 0-3 1-5 1S9 3 7 3z" />,
  <g key="2"><circle cx="12" cy="12" r="9" /><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01" /></g>,
  <path key="3" d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4zM18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9z" />,
  <path key="4" d="M4 10h16M6 10V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4M7 10v4c0 3 1 6 2.5 6S11 17 12 17s1 3 2.5 3S17 17 17 14v-4" />,
  <path key="5" d="M8 3h8l-1 4H9zM10 7v3M14 7v3M9 10h6l-.5 3h-5zM10 13l.5 3h3l.5-3M11 16l.5 5h1l.5-5" />,
  <path key="6" d="M12 2v6M9 5h6M5 12h14l-1.5 9h-11z" />,
  <path key="7" d="M3 12h18M6 9v6M10 9v6M14 9v6M18 9v6" />,
  <g key="8"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></g>,
];
