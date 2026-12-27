

const ICON_SVG = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ICON = {
  eye: ICON_SVG('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>'),
  eyeOff: ICON_SVG('<path d="M3 3l18 18"/><path d="M10.6 5.1A10.4 10.4 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3 3.9"/><path d="M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>'),
  results: ICON_SVG('<path d="M4 20h16"/><path d="M7.5 16.5V11"/><path d="M12 16.5V6"/><path d="M16.5 16.5V9"/>'),
  regions: ICON_SVG('<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2Z"/>'),
  dashboard: ICON_SVG('<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>'),
  connect: ICON_SVG('<path d="M9 3.5v4M15 3.5v4"/><path d="M6 7.5h12v3.2a6 6 0 0 1-12 0V7.5Z"/><path d="M12 16.8v3.7"/>'),
  integrations: ICON_SVG('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><path d="M16.5 13.5v6M13.5 16.5h6"/>'),
  carbon: ICON_SVG('<path d="M4.5 19.5C4.5 11 10 5 20 4.5c.5 9.5-4.5 15-13 15Z"/><path d="M4.5 19.5 14 10"/>'),
  inbox: ICON_SVG('<path d="M4 13.5 6.4 5.5h11.2L20 13.5v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4Z"/><path d="M4 13.5h4.4l1.2 2.5h4.8l1.2-2.5H20"/>'),
  team: ICON_SVG('<circle cx="9" cy="8" r="3"/><path d="M3.5 19.5a5.5 5.5 0 0 1 11 0"/><path d="M16 5.6a3 3 0 0 1 0 5.8"/><path d="M17.2 14.6a4.6 4.6 0 0 1 3.3 4.4"/>'),
  billing: ICON_SVG('<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18"/><path d="M7 14.5h3.5"/>'),
  settings: ICON_SVG('<path d="M5 8h8M17 8h2M5 16h2M11 16h8"/><circle cx="15" cy="8" r="2"/><circle cx="9" cy="16" r="2"/>'),
  sidebar: ICON_SVG('<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M9.5 4.5v15"/><path d="m16 9-2.5 3 2.5 3"/>'),
  calendar: ICON_SVG('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3.5v3M16 3.5v3M4 10h16"/>'),
};
