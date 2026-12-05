'use client';

import { SiteHeader } from '@heyorca/ui';

import { siteLinks } from '@/fixtures/navigation';
import { setTheme } from '@/lib/theme-script';

/** The landing header, wired to the app's theme setter (functions can't cross from the server). */
export function LandingHeader() {
  // "Log in" opens the prototype dashboard.
  return <SiteHeader links={siteLinks} onThemeChange={setTheme} loginHref="/app/calendar" />;
}
