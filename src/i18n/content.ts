import { getCollection, getEntry } from 'astro:content';
import type { Locale } from './config';

/** Vietnamese content lives in a `vi/` folder inside each collection. */
const VI_PREFIX = 'vi/';

/** Load a `pages` collection entry for a locale, falling back to English. */
export async function getPageEntry(id: string, locale: Locale) {
	if (locale !== 'en') {
		const localized = await getEntry('pages', `${VI_PREFIX}${id}`);
		if (localized) return localized;
	}

	const entry = await getEntry('pages', id);
	if (!entry) throw new Error(`Missing content entry: pages/${id}.md`);
	return entry;
}

export function isBlogEntryForLocale(id: string, locale: Locale): boolean {
	const isVietnamese = id.startsWith(VI_PREFIX);
	return locale === 'vi' ? isVietnamese : !isVietnamese;
}

/** The public slug of a blog entry, without its locale folder. */
export function blogSlug(id: string): string {
	return id.startsWith(VI_PREFIX) ? id.slice(VI_PREFIX.length) : id;
}

export async function getBlogEntries(locale: Locale) {
	const entries = await getCollection('blog');
	return entries
		.filter((entry) => isBlogEntryForLocale(entry.id, locale))
		.sort((a, b) => a.data.order - b.data.order);
}
