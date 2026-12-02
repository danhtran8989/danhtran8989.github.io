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
};

/**
 * Deliberately small, dependency-free highlighter for the handful of
 * languages used in the field notes. Unknown languages fall back to plain text.
 */
export function highlight(code: string, language = 'text') {
	const lang = language.toLowerCase();
	const keywords =
		KEYWORDS[lang === 'typescript' ? 'ts' : lang === 'py' ? 'python' : lang] ?? [];

	return escapeHtml(code).replace(
		/(\/\/[^\n]*|#[^\n]*)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)(?=\s*\()|([A-Za-z_$][\w$]*)/g,
		(match, comment, string, number, call, word) => {
			if (comment) return `<span class="tok-comment">${comment}</span>`;
			if (string) return `<span class="tok-string">${string}</span>`;
			if (number) return `<span class="tok-number">${number}</span>`;
			if (call) return `<span class="tok-call">${call}</span>`;
			if (word) {
				if (keywords.includes(word)) return `<span class="tok-key">${word}</span>`;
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
