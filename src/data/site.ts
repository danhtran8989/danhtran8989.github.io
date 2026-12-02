import {
	siteConfig,
	projectsConfig,
	blogConfig,
	certificatesConfig,
} from './config';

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

export const blogPosts = (blogConfig.posts as BlogPost[]).map((post) => ({
	...post,
	content: post.content as PostBlock[],
}));

export type FormulaLine = {
	expr: string;
	latex?: string;
	note?: string;
	tone?: 'blue' | 'orange' | 'green' | 'paper';
};

export type FormulaTerm = {
	label: string;
	latex?: string;
	name: string;
	description: string;
};

export type PostBlock =
	| { type: 'p'; text: string }
	| { type: 'h2'; text: string }
	| { type: 'h3'; text: string }
	| { type: 'blockquote'; text: string }
	| { type: 'ul'; items: string[] }
	| { type: 'code'; code: string; language?: string; filename?: string; caption?: string; numbers?: boolean }
	| { type: 'formula'; title?: string; kicker?: string; lines: FormulaLine[]; terms?: FormulaTerm[]; caption?: string }
	| { type: 'chart'; variant: 'routing' | 'probe' | 'hbar' | 'spark' | 'pie' | 'scatter' | 'hist' | 'sankey' }
	| { type: 'table'; head: string[]; rows: string[][]; caption?: string; label?: string; align?: 'left' | 'center' }
	| { type: 'note'; label: string; text: string; tone?: 'blue' | 'orange' | 'green' }
	| { type: 'media'; kind: 'video' | 'audio'; src: string; title: string; caption?: string };

export interface BlogPost {
	slug: string;
	category: string;
	title: string;
	read: string;
	date: string;
	excerpt: string;
	theme?: 'command-line';
	content: PostBlock[];
}
