import {
	certificatesConfig,
	certificatesViConfig,
	certificationsConfig,
	certificationsViConfig,
	projectsConfig,
	projectsViConfig,
	siteConfig,
	siteViConfig,
} from './config';
import type { Locale } from '../i18n/config';

export type NavItem = {
	label: string;
	href?: string;
	children?: { label: string; href: string }[];
};

export interface Site {
	name: string;
	domain: string;
	email: string;
	nav: NavItem[];
	socials: { label: string; href: string; text?: string }[];
	footer: {
		eyebrow: string;
		note: string;
		linksLabel: string;
		contactLabel: string;
	};
}

export interface Project {
	eyebrow: string;
	mark: string;
	status: string;
	title: string;
	description: string;
	meta: string;
	href: string;
}

export interface Certificate {
	title: string;
	date: string;
	description: string;
	href?: string;
}

export interface CertificateGroup {
	provider: string;
	note: string;
	items: Certificate[];
}

export interface Credential {
	eyebrow: string;
	title: string;
	provider: string;
	issued: string;
	valid: string;
	href?: string;
	panel?: boolean;
}

const sites: Record<Locale, Site> = {
	en: siteConfig as Site,
	vi: siteViConfig as Site,
};

const projectSets: Record<Locale, Project[]> = {
	en: projectsConfig.projects as Project[],
	vi: projectsViConfig.projects as Project[],
};

const projectLabelSets: Record<Locale, { scope: string; stack: string }> = {
	en: projectsConfig.labels as { scope: string; stack: string },
	vi: projectsViConfig.labels as { scope: string; stack: string },
};

const certificateGroupSets: Record<Locale, CertificateGroup[]> = {
	en: certificatesConfig.groups as CertificateGroup[],
	vi: certificatesViConfig.groups as CertificateGroup[],
};

const credentialSets: Record<Locale, Credential[]> = {
	en: certificationsConfig.credentials as Credential[],
	vi: certificationsViConfig.credentials as Credential[],
};

export function getSite(locale: Locale): Site {
	return sites[locale];
}

export function getProjects(locale: Locale): Project[] {
	return projectSets[locale];
}

export function getProjectLabels(locale: Locale): { scope: string; stack: string } {
	return projectLabelSets[locale];
}

export function getCertificateGroups(locale: Locale): CertificateGroup[] {
	return certificateGroupSets[locale];
}

export function getCertificates(locale: Locale): (Certificate & { provider: string })[] {
	return certificateGroupSets[locale].flatMap((group) =>
		group.items.map((item) => ({ ...item, provider: group.provider })),
	);
}

export function getCredentials(locale: Locale): Credential[] {
	return credentialSets[locale];
}

// Backwards-compatible English exports for modules that do not need a locale.
export const site = sites.en;
export const projects = projectSets.en;
export const projectLabels = projectLabelSets.en;
export const certificateGroups = certificateGroupSets.en;
export const certificates = getCertificates('en');
