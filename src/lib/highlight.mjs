const escapeHtml = (value) =>
	value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const KEYWORDS = {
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

const canonicalLanguage = (language = 'text') => {
	const lang = language.toLowerCase();
	if (lang === 'typescript') return 'ts';
	if (lang === 'py') return 'python';
	if (lang === 'yml') return 'yaml';
	if (lang === 'jsonc') return 'json';
	return lang;
};

/**
 * Tokenize a snippet into `{ text, className }` parts. Text is returned raw so
 * callers can render hast nodes or escaped HTML without double escaping.
 */
export function highlightTokens(code, language = 'text') {
	const canonical = canonicalLanguage(language);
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

	const tokens = [];
	let last = 0;
	let match;

	while ((match = pattern.exec(code))) {
		if (match.index > last) tokens.push({ text: code.slice(last, match.index) });

		const [full, comment, string, number, call, word] = match;
		const after = code.slice(match.index + full.length);
		let className;

		if (comment) {
			className = 'tok-comment';
		} else if (string) {
			className = isStructured && /^\s*:/.test(after) ? 'tok-prop' : 'tok-string';
		} else if (number) {
			className = 'tok-number';
		} else if (call) {
			className = 'tok-call';
		} else if (word) {
			const lookup = isSql ? word.toLowerCase() : word;
			if (keywords.includes(lookup)) {
				className = 'tok-key';
			} else if (isStructured && /^\s*:/.test(after)) {
				className = 'tok-prop';
			} else if (['LayerNorm', 'ReLU', 'exp', 'max', 'mean'].includes(word)) {
				className = 'tok-call';
			}
		}

		tokens.push(className ? { text: full, className } : { text: full });
		last = match.index + full.length;
	}

	if (last < code.length) tokens.push({ text: code.slice(last) });
	return tokens;
}

/**
 * Deliberately small, dependency-free highlighter for the handful of
 * languages used in the field notes. Unknown languages fall back to plain text.
 */
export function highlight(code, language = 'text') {
	return highlightTokens(code, language)
		.map((token) =>
			token.className
				? `<span class="${token.className}">${escapeHtml(token.text)}</span>`
				: escapeHtml(token.text),
		)
		.join('');
}

export { escapeHtml };
