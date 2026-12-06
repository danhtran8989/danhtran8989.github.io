import { highlightTokens } from './highlight.mjs';

const metaPattern = /([\w-]+)=(?:"([^"]*)"|'([^']*)'|(\S+))/g;

function parseMeta(meta = '') {
	const attrs = {};
	let match;
	while ((match = metaPattern.exec(meta))) {
		attrs[match[1]] = match[2] ?? match[3] ?? match[4] ?? '';
	}
	return attrs;
}

function textNode(value) {
	return { type: 'text', value };
}

function element(tagName, properties, children = []) {
	return { type: 'element', tagName, properties, children };
}

function rawText(node) {
	if (!node) return '';
	if (node.type === 'text') return node.value;
	if (Array.isArray(node.children)) return node.children.map(rawText).join('');
	return '';
}

function buildCodeLine(line, index, language, numbers) {
	const children = [];

	if (numbers) {
		children.push(
			element(
				'span',
				{ className: ['cl-code-block__num'], 'aria-hidden': 'true' },
				[textNode(String(index + 1).padStart(2, '0'))],
			),
		);
	}

	children.push(
		element(
			'span',
			{ className: ['cl-code-block__src'] },
			highlightTokens(line || ' ', language).map((token) =>
				token.className
					? element('span', { className: [token.className] }, [textNode(token.text)])
					: textNode(token.text),
			),
		),
	);

	return element('span', { className: ['cl-code-block__line'] }, children);
}

function buildFigure(codeElement) {
	const classNames = codeElement.properties?.className;
	const className = Array.isArray(classNames) ? classNames : typeof classNames === 'string' ? classNames.split(/\s+/) : [];
	const languageClass = className.find((value) => value.startsWith('language-'));
	const language = languageClass ? languageClass.slice('language-'.length) : 'text';
	const meta =
		codeElement.data?.meta ?? codeElement.properties?.metastring ?? codeElement.properties?.dataMeta ?? '';
	const attrs = parseMeta(String(meta));
	const source = rawText(codeElement).replace(/\s+$/, '');
	const numbers = attrs.numbers !== 'false';
	const label = attrs.filename ?? attrs.title ?? `${language.toUpperCase()} / SNIPPET`;
	const lines = source.split('\n');

	const bar = element(
		'figcaption',
		{ className: ['cl-code-block__bar'] },
		[
			element(
				'span',
				{ className: ['cl-code-block__dots'], 'aria-hidden': 'true' },
				[element('i', {}, []), element('i', {}, []), element('i', {}, [])],
			),
			element('span', { className: ['cl-code-block__name'] }, [textNode(label)]),
			element(
				'button',
				{
					type: 'button',
					className: ['cl-code-block__copy'],
					'data-copy-code': '',
					'aria-label': 'Copy code',
				},
				[textNode('[ copy ]')],
			),
		],
	);

	const pre = element(
		'pre',
		{ className: ['cl-code-block__pre'], 'data-code': source },
		[element('code', {}, lines.map((line, index) => buildCodeLine(line, index, language, numbers)))],
	);

	const children = [bar, pre];

	if (attrs.caption) {
		children.push(element('figcaption', { className: ['cl-caption'] }, [textNode(attrs.caption)]));
	}

	return element('figure', { className: ['cl-code-block'] }, children);
}

function transform(parent) {
	if (!Array.isArray(parent.children)) return;

	parent.children = parent.children.map((child) => {
		if (child.type === 'element' && child.tagName === 'pre') {
			const code = child.children?.find(
				(node) => node.type === 'element' && node.tagName === 'code',
			);
			if (code) {
				return buildFigure(code);
			}
		}
		transform(child);
		return child;
	});
}

/**
 * Replace fenced code blocks with the same markup as the old `CodeBlock`
 * component. Fence meta supports `filename`, `title`, `caption`, and
 * `numbers=false`:
 *
 * ```python filename="probe.py" caption="What it does."
 * ...
 * ```
 */
export function rehypeCodeBlock() {
	return (tree) => transform(tree);
}

export default rehypeCodeBlock;
