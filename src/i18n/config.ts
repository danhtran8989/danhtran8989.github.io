export const locales = ['en', 'vi'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export function isLocale(value: string | undefined): value is Locale {
	return value === 'en' || value === 'vi';
}

/** Derive the active locale from a request pathname. */
export function getLocaleFromPath(pathname: string): Locale {
	return /^\/vi(?:\/|$)/.test(pathname) ? 'vi' : 'en';
}

/** Remove the `/vi` prefix from a pathname, keeping a leading slash. */
export function stripLocalePrefix(pathname: string): string {
	const stripped = pathname.replace(/^\/vi(?=\/|$)/, '');
	return stripped === '' ? '/' : stripped;
}

/** Build a locale-aware internal path. English keeps the bare path. */
export function localePath(locale: Locale, path = '/'): string {
	const clean = path.startsWith('/') ? path : `/${path}`;
	if (locale === 'en') return clean;
	return clean === '/' ? '/vi/' : `/vi${clean}`;
}

export function otherLocale(locale: Locale): Locale {
	return locale === 'en' ? 'vi' : 'en';
}
