import { getCertificates, getProjects, getSite } from './site';
import { localePath } from '../i18n/config';
import type { Locale } from '../i18n/config';

export type SearchGroup = string;

export interface SearchItem {
	title: string;
	href: string;
	group: SearchGroup;
	meta: string;
	description?: string;
	keywords?: string[];
	external?: boolean;
}

export const searchGroups: Record<Locale, SearchGroup[]> = {
	en: ['Pages', 'Writing', 'Projects', 'Credentials', 'Elsewhere'],
	vi: ['Trang', 'Bài viết', 'Dự án', 'Chứng chỉ', 'Nơi khác'],
};

const pageMeta: Record<Locale, string> = {
	en: 'Page',
	vi: 'Trang',
};

const corePages: Record<
	Locale,
	Array<{ title: string; href: string; description: string; keywords: string[]; meta?: string }>
> = {
	en: [
		{
			title: 'About',
			href: '/',
			description: 'A doctor turned AI engineer: medicine, machine learning, and Vietnamese data.',
			keywords: ['about', 'home', 'tran pham cong danh', 'danh tran', 'danhtran2mind', 'ai engineer', 'medical doctor', 'md', 'master of engineering', 'vietnam', 'hcmc', 'healthcare ai', 'hello', 'principles'],
		},
		{
			title: 'Blog',
			href: '/blog',
			description: 'Notes from the build: tutorials on Python, tooling, and machine learning.',
			keywords: ['blog', 'writing', 'notes', 'articles', 'posts', 'python', 'tutorial', 'kaggle', 'git', 'streamlit', 'readme', 'tooling'],
		},
		{
			title: 'CV',
			href: '/cv',
			description: 'Curriculum vitae: education, experience, skills, and selected projects.',
			keywords: ['cv', 'curriculum vitae', 'education', 'experience', 'profile', 'skills', 'achievements', 'languages', 'english', 'vietnamese', 'vietnam', 'contact', 'download', 'print', 'osas', 'karuna', 'dental clinic', 'hcmut', 'university of health sciences'],
		},
		{
			title: 'Resume',
			href: '/resume',
			description: 'One-page overview: work experience, education, and core skills.',
			keywords: ['resume', 'one page', 'overview', 'experience', 'skills', 'education', 'selected project', 'ai engineer', 'download', 'print', 'tools', 'technologies', 'vietnam', 'contact', 'email'],
		},
		{
			title: 'Projects',
			href: '/projects',
			description: 'Twenty open-source projects across NLP, vision, audio, and data engineering.',
			keywords: ['projects', 'work', 'portfolio', 'github', 'repository', 'nlp', 'computer vision', 'audio', 'data engineering', 'lora', 'rag', 'tts', 'asr', 'whisper', 'spark', 'airflow', 'diffusion'],
		},
		{
			title: 'Certificates',
			href: '/certificates',
			description: 'Sixty-one course certificates and skill badges, grouped by provider.',
			keywords: ['certificates', 'courses', 'course certificate', 'track', 'skill badge', 'datacamp', 'kaggle', 'microsoft learn', 'opencv', 'cognitive class', 'netacad', 'anthropic', 'aws skill builder', 'freecodecamp', 'learning milestones'],
		},
		{
			title: 'Certifications',
			href: '/certifications',
			description: 'Assessed badges and career tracks, with a link to verify each one.',
			keywords: ['certifications', 'certification', 'credentials', 'assessment', 'assessed', 'credly', 'pcap', 'associate ai engineer', 'machine learning engineer', 'verify credential', 'issued', 'no expiry'],
		},
		{
			title: 'Videos',
			href: '/videos',
			meta: 'Media',
			description: 'Short clips and videos served from the media archive.',
			keywords: ['videos', 'video', 'media', 'clip', 'watch', 'mp4'],
		},
		{
			title: 'Podcasts',
			href: '/podcasts',
			meta: 'Media',
			description: 'Long-form audio episodes played in the glass media archive.',
			keywords: ['podcasts', 'podcast', 'episode', 'audio', 'media', 'listen', 'mp3', 'wav', 'talk'],
		},
	],
	vi: [
		{
			title: 'Giới thiệu',
			href: '/',
			description: 'Từ bác sĩ thành kỹ sư AI: y học, học máy và dữ liệu tiếng Việt.',
			keywords: ['giới thiệu', 'trang chủ', 'trần phạm công danh', 'danh trần', 'danhtran2mind', 'kỹ sư ai', 'bác sĩ', 'thạc sĩ', 'việt nam', 'tp hcm', 'ai y tế', 'nguyên tắc'],
		},
		{
			title: 'Blog',
			href: '/blog',
			description: 'Ghi chú trong lúc xây dựng: hướng dẫn về Python, công cụ và học máy.',
			keywords: ['blog', 'bài viết', 'ghi chú', 'python', 'hướng dẫn', 'kaggle', 'git', 'streamlit', 'readme', 'công cụ'],
		},
		{
			title: 'CV',
			href: '/cv',
			description: 'Lý lịch cá nhân: học vấn, kinh nghiệm, kỹ năng và các dự án tiêu biểu.',
			keywords: ['cv', 'lý lịch', 'học vấn', 'kinh nghiệm', 'hồ sơ', 'kỹ năng', 'thành tựu', 'ngôn ngữ', 'tiếng anh', 'tiếng việt', 'việt nam', 'liên hệ', 'tải xuống', 'in', 'osas', 'karuna', 'nha khoa', 'hcmut', 'đại học khoa học sức khỏe'],
		},
		{
			title: 'Hồ sơ năng lực',
			href: '/resume',
			description: 'Tóm tắt một trang: kinh nghiệm làm việc, học vấn và kỹ năng cốt lõi.',
			keywords: ['hồ sơ', 'resume', 'một trang', 'kinh nghiệm', 'kỹ năng', 'học vấn', 'dự án tiêu biểu', 'kỹ sư ai', 'tải xuống', 'in', 'công cụ', 'công nghệ', 'việt nam', 'liên hệ', 'email'],
		},
		{
			title: 'Dự án',
			href: '/projects',
			description: 'Hai mươi dự án mã nguồn mở về NLP, thị giác, âm thanh và kỹ thuật dữ liệu.',
			keywords: ['dự án', 'công việc', 'portfolio', 'github', 'kho mã', 'nlp', 'thị giác máy tính', 'âm thanh', 'kỹ thuật dữ liệu', 'lora', 'rag', 'tts', 'asr', 'whisper', 'spark', 'airflow', 'diffusion'],
		},
		{
			title: 'Chứng chỉ khóa học',
			href: '/certificates',
			description: 'Sáu mươi mốt chứng chỉ khóa học và huy hiệu kỹ năng, nhóm theo đơn vị cấp.',
			keywords: ['chứng chỉ', 'khóa học', 'huy hiệu', 'datacamp', 'kaggle', 'microsoft learn', 'opencv', 'cognitive class', 'netacad', 'anthropic', 'aws skill builder', 'freecodecamp'],
		},
		{
			title: 'Chứng nhận',
			href: '/certifications',
			description: 'Các huy hiệu và lộ trình nghề nghiệp đã được đánh giá, kèm liên kết xác minh.',
			keywords: ['chứng nhận', 'chứng chỉ', 'đánh giá', 'credly', 'pcap', 'kỹ sư ai associate', 'kỹ sư học máy', 'xác minh', 'cấp ngày', 'không hết hạn'],
		},
		{
			title: 'Video',
			href: '/videos',
			meta: 'Truyền thông',
			description: 'Các đoạn clip và video ngắn trong kho truyền thông.',
			keywords: ['video', 'clip', 'truyền thông', 'xem', 'mp4'],
		},
		{
			title: 'Podcast',
			href: '/podcasts',
			meta: 'Truyền thông',
			description: 'Các tập âm thanh dài trong kho truyền thông.',
			keywords: ['podcast', 'tập', 'âm thanh', 'nghe', 'mp3', 'wav', 'talk'],
		},
	],
};

export type PostSearchSource = {
	slug: string;
	title: string;
	category: string;
	excerpt: string;
	date: string;
	read: string;
	body: string;
};

/**
 * Turn blog collection entries into search results. The body is stripped of
 * MDX syntax and component tags so a plain-text search can still match it.
 */
export function postSearchItems(posts: PostSearchSource[], locale: Locale): SearchItem[] {
	return posts.map((post) => {
		const body = post.body
			.replace(/^---[\s\S]*?---/m, '')
			.replace(/^import\s.+$/gm, '')
			.replace(/^export\s.+$/gm, '')
			.replace(/<[^>]+>/g, ' ')
			.replace(/[#*_`>|]/g, ' ')
			.replace(/\s+/g, ' ')
			.trim();

		return {
			title: post.title,
			href: localePath(locale, `/blog/${post.slug}`),
			group: searchGroups[locale][1],
			meta: post.category,
			description: post.excerpt,
			keywords: [post.category, post.date, post.read, body],
		};
	});
}

const socialDescriptions: Record<Locale, Record<string, string>> = {
	en: {
		Email: 'Send me a note.',
		GitHub: 'Code, experiments, and every project on this site.',
		'Hugging Face': 'Fine-tuned models, datasets, and demos.',
		GitLab: 'Mirrors and other repositories.',
		LinkedIn: 'Professional profile and experience.',
		X: 'Short notes and things I find interesting.',
		Facebook: 'The personal side.',
	},
	vi: {
		Email: 'Gửi cho tôi một lời nhắn.',
		GitHub: 'Mã nguồn, thử nghiệm và mọi dự án trên trang này.',
		'Hugging Face': 'Mô hình tinh chỉnh, bộ dữ liệu và demo.',
		GitLab: 'Bản sao và các kho mã khác.',
		LinkedIn: 'Hồ sơ nghề nghiệp và kinh nghiệm.',
		X: 'Ghi chú ngắn và những điều tôi thấy thú vị.',
		Facebook: 'Một chút đời thường.',
	},
};

export function getSearchItems(locale: Locale): SearchItem[] {
	const site = getSite(locale);
	const groups = searchGroups[locale];

	const pages: SearchItem[] = corePages[locale].map((page) => ({
		title: page.title,
		href: localePath(locale, page.href),
		group: groups[0],
		meta: page.meta ?? pageMeta[locale],
		description: page.description,
		keywords: page.keywords,
	}));

	const projectItems: SearchItem[] = getProjects(locale).map((project) => ({
		title: project.title,
		href: localePath(locale, '/projects'),
		group: groups[2],
		meta: project.eyebrow,
		description: project.description,
		keywords: [project.eyebrow, project.mark, project.status, project.meta],
	}));

	const credentialItems: SearchItem[] = getCertificates(locale).map((certificate) => ({
		title: certificate.title,
		href: localePath(locale, '/certificates'),
		group: groups[3],
		meta: certificate.provider,
		description: certificate.description,
		keywords: [certificate.provider, certificate.date, certificate.description],
	}));

	const elsewhere: SearchItem[] = site.socials.map((social) => ({
		title: social.text ?? social.label,
		href: social.href,
		group: groups[4],
		meta: social.label,
		description: socialDescriptions[locale][social.label] ?? '',
		keywords: [social.label, 'contact', 'social', 'link'],
		external: !social.href.startsWith('mailto:'),
	}));

	return [...pages, ...projectItems, ...credentialItems, ...elsewhere];
}
