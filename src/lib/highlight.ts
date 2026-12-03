const escapeHtml = (value: string) =>
	value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const KEYWORDS: Record<string, string[]> = {
	ts: [
		'import',
		'from',
		'export',
		'const',
		'let',
		'var',
		'function',
		'return',
		'if',
		'else',
		'for',
		'of',
		'in',
		'await',
		'async',
		'new',
		'type',
		'interface',
		'as',
		'null',
		'undefined',
		'true',
		'false',
	],
	python: [
		'import',
		'from',
		'def',
		'return',
		'if',
		'elif',
		'else',
		'for',
		'in',
		'while',
		'with',
		'as',
		'class',
		'lambda',
		'not',
		'and',
		'or',
		'None',
		'True',
		'False',
	],
	java: ['public', 'private', 'class', 'static', 'void', 'return', 'new', 'final', 'if', 'else', 'for', 'while', 'String', 'int', 'true', 'false'],
	javascript: ['const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'of', 'in', 'new', 'class', 'async', 'await', 'import', 'from', 'export', 'null', 'undefined', 'true', 'false'],
	js: ['const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'of', 'in', 'new', 'class', 'async', 'await', 'import', 'from', 'export', 'null', 'undefined', 'true', 'false'],
	csharp: ['using', 'class', 'static', 'void', 'return', 'new', 'if', 'else', 'for', 'while', 'string', 'int', 'var', 'true', 'false', 'public', 'private'],
	'c#': ['using', 'class', 'static', 'void', 'return', 'new', 'if', 'else', 'for', 'while', 'string', 'int', 'var', 'true', 'false', 'public', 'private'],
	cpp: ['include', 'using', 'namespace', 'return', 'if', 'else', 'for', 'while', 'const', 'int', 'void', 'std', 'string', 'auto', 'class', 'public', 'private'],
	go: ['package', 'import', 'func', 'return', 'if', 'else', 'for', 'range', 'var', 'const', 'type', 'struct', 'map', 'string', 'int', 'bool', 'nil', 'true', 'false'],
	rust: ['fn', 'let', 'mut', 'return', 'if', 'else', 'for', 'in', 'loop', 'match', 'pub', 'use', 'mod', 'struct', 'enum', 'impl', 'self', 'String', 'str', 'bool', 'true', 'false'],
	json: ['true', 'false', 'null'],
	yaml: ['true', 'false', 'null', 'yes', 'no', 'on', 'off'],
	sql: [
		'add',
		'all',
		'alter',
		'and',
		'as',
		'asc',
		'between',
		'boolean',
		'by',
		'case',
		'column',
		'create',
		'date',
		'default',
		'delete',
		'desc',
		'distinct',
		'drop',
		'else',
		'end',
		'exists',
		'false',
		'foreign',
		'from',
		'group',
		'having',
		'in',
		'index',
		'inner',
		'insert',
		'integer',
		'into',
		'is',
		'join',
		'key',
		'left',
		'like',
		'limit',
		'not',
		'null',
		'numeric',
		'offset',
		'on',
		'or',
		'order',
		'outer',
		'primary',
		'references',
		'returning',
		'right',
		'select',
		'serial',
		'set',
		'table',
		'text',
		'then',
		'timestamp',
		'true',
		'union',
		'update',
		'values',
		'varchar',
		'when',
		'where',
		'with',
	],
};

/**
 * Deliberately small, dependency-free highlighter for the handful of
 * languages used in the field notes. Unknown languages fall back to plain text.
 */
export function highlight(code: string, language = 'text') {
	const lang = language.toLowerCase();
	const canonical =
		lang === 'typescript'
			? 'ts'
			: lang === 'py'
				? 'python'
				: lang === 'yml'
					? 'yaml'
					: lang === 'jsonc'
						? 'json'
						: lang;
	const keywords = KEYWORDS[canonical] ?? [];
	const isSql = canonical === 'sql';
	const isStructured = canonical === 'json' || canonical === 'yaml';
	const commentPattern = isSql
		? '--[^\\n]*|\\/\\/[^\\n]*|#[^\\n]*'
		: '\\/\\/[^\\n]*|#[^\\n]*';

	const pattern = new RegExp(
		`(${commentPattern})|("(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*')|(\\b\\d+(?:\\.\\d+)?\\b)|([A-Za-z_$][\\w$]*)(?=\\s*\\()|([A-Za-z_$][\\w$]*)`,
		'g',
	);

	return escapeHtml(code).replace(
		pattern,
		(match, comment, string, number, call, word, offset: number, source: string) => {
			if (comment) return `<span class="tok-comment">${comment}</span>`;
			if (string) {
				const after = source.slice(offset + match.length);
				const isProperty = isStructured && /^\s*:/.test(after);
				return `<span class="${isProperty ? 'tok-prop' : 'tok-string'}">${string}</span>`;
			}
			if (number) return `<span class="tok-number">${number}</span>`;
			if (call) return `<span class="tok-call">${call}</span>`;
			if (word) {
				const lookup = isSql ? word.toLowerCase() : word;
				if (keywords.includes(lookup)) return `<span class="tok-key">${word}</span>`;
				if (isStructured) {
					const after = source.slice(offset + match.length);
					if (/^\s*:/.test(after)) return `<span class="tok-prop">${word}</span>`;
				}
				if (['LayerNorm', 'ReLU', 'exp', 'max', 'mean'].includes(word)) {
					return `<span class="tok-call">${word}</span>`;
				}
				return word;
			}
			return match;
		},
	);
}

export { escapeHtml };
