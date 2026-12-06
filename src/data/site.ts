import { siteConfig, projectsConfig, certificatesConfig } from './config';

export type NavItem = {
	label: string;
	href?: string;
	children?: { label: string; href: string }[];
};

export const site = siteConfig as {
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
};

export const projectLabels = projectsConfig.labels as {
	scope: string;
	stack: string;
};

export const projects = projectsConfig.projects as {
	eyebrow: string;
	mark: string;
	status: string;
	title: string;
	description: string;
	meta: string;
	href: string;
}[];

export interface Certificate {
	title: string;
	date: string;
	description: string;
	href?: string;
}

export const certificateGroups = certificatesConfig.groups as {
	provider: string;
	note: string;
	items: Certificate[];
}[];

export const certificates = certificateGroups.flatMap((group) =>
	group.items.map((item) => ({ ...item, provider: group.provider })),
);
