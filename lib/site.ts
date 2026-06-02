// Centralised site constants used for SEO (metadata, sitemap, robots, JSON-LD).
// Set NEXT_PUBLIC_SITE_URL in the environment to the real production domain;
// the fallback is only a placeholder for local/dev builds.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://florencialopez.com'
).replace(/\/$/, '')

export const SITE_NAME = 'Florencia López'
export const SITE_TITLE = 'Florencia López | UX/UI Designer'
export const SITE_DESCRIPTION =
  'Senior UX/UI Designer crafting calm, accessible and visually refined digital products — UX strategy, design systems and cinematic interface design for complex platforms.'

export const SOCIAL = {
  email: 'florencialopez.uxui@gmail.com',
  linkedin: 'https://www.linkedin.com/in/florencialopez-uxui',
  behance: 'https://www.behance.net/florencialopez',
}
