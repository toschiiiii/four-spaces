'use client';

import { useEffect } from 'react';

const STYLE_ID = 'four-spaces-gear-style';

// Same gear shape as the Settings icon from lucide-react, used as a mask so it takes the button's colors.
const GEAR_SVG =
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'>" +
  "<path d='M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915'/>" +
  "<circle cx='12' cy='12' r='3'/></svg>";

const CSS = `
  [data-nextjs-dev-tools-button],
  #next-logo,
  button[data-next-mark] { justify-content: center !important; }
  [data-nextjs-dev-tools-button] svg,
  #next-logo svg,
  button[data-next-mark] svg { display: none !important; }
  [data-nextjs-dev-tools-button]::after,
  #next-logo::after,
  button[data-next-mark]::after {
    content: '';
    display: block;
    flex: none;
    width: 22px;
    height: 22px;
    background: #ffffff;
    transition: background-color 0.15s ease;
    -webkit-mask: url("data:image/svg+xml;utf8,${encodeURIComponent(GEAR_SVG)}") center / contain no-repeat;
    mask: url("data:image/svg+xml;utf8,${encodeURIComponent(GEAR_SVG)}") center / contain no-repeat;
  }

  /* Hover: flip to a white circle with a black gear, like the Calculate button. */
  [data-next-badge][data-error="false"][data-status="none"] {
    transition: background-color 0.15s ease, box-shadow 0.15s ease !important;
  }
  [data-next-badge][data-error="false"][data-status="none"]:hover {
    background-color: #ffffff !important;
    box-shadow: 0 0 0 1px #000000, 0 16px 32px -8px rgba(0, 0, 0, 0.24) !important;
  }
  [data-next-badge][data-error="false"][data-status="none"]:hover #next-logo::after {
    background: #000000;
  }
`;

/**
 * Development only: replaces the Next.js dev tools logo with a plain gear.
 * Renders nothing, and does nothing in production builds.
 */
export function DevToolsGear() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'development') return;

    const inject = () => {
      document.querySelectorAll('nextjs-portal').forEach(portal => {
        const root = portal.shadowRoot;
        if (!root || root.getElementById(STYLE_ID)) return;
        const style = document.createElement('style');
        style.id = STYLE_ID;
        style.textContent = CSS;
        root.appendChild(style);
      });
    };

    inject();
    const observer = new MutationObserver(inject);
    observer.observe(document.body, { childList: true, subtree: true });
    const timer = window.setInterval(inject, 1000);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  return null;
}