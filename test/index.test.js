import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readdirSync } from 'node:fs';

const ROOT = process.cwd();
function read(p) {
	return readFileSync(new URL(p, 'file://' + ROOT + '/'), 'utf8');
}
function listDir(p) {
	return readdirSync(new URL(p, 'file://' + ROOT + '/'));
}

test('LICENSE exists with exact copyright line', () => {
	const lic = read('LICENSE');
	assert.ok(lic.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'LICENSE missing exact copyright line');
});

test('README credits Asdale Dynamics, LLC', () => {
	const readme = read('README.md');
	assert.ok(/Asdale Dynamics, LLC/.test(readme), 'README does not credit Asdale Dynamics, LLC');
});

test('README has a Usage section with copy-paste commands', () => {
	const readme = read('README.md');
	assert.ok(/^#+\s*Usage\s*$/m.test(readme), 'README missing Usage section');
	assert.ok(/```[\s\S]*?```/.test(readme), 'README missing copy-paste code block');
});

test('docs directory has 4 markdown guides', () => {
	const docs = listDir('docs').filter((f) => f.endsWith('.md'));
	assert.strictEqual(docs.length, 4, 'expected 4 markdown docs');
});

test('at least 3 docs have 3000+ words', () => {
	const docs = listDir('docs').filter((f) => f.endsWith('.md')).sort();
	const counts = docs.map((f) => read('docs/' + f).split(/\s+/).filter(Boolean).length);
	const over3k = counts.filter((c) => c >= 3000).length;
	assert.ok(over3k >= 3, `expected >=3 docs with 3000+ words, got ${over3k}: ${JSON.stringify(counts)}`);
});

test('HTML site files exist and local links resolve', () => {
	const html = listDir('site').filter((f) => f.endsWith('.html'));
	assert.ok(html.includes('index.html'), 'site/index.html missing');
	const index = read('site/index.html');
	for (const page of ['scheduling.html', 'medical-paperwork.html', 'family-updates-benefits.html', 'printable-care-worksheet.html']) {
		assert.ok(html.includes(page), `site/${page} missing`);
		assert.ok(new RegExp('href="' + page + '"').test(index), `index.html does not link to ${page}`);
	}
});

test('no stubs, TODOs, or placeholder content in docs and README', () => {
	const files = ['README.md', ...listDir('docs').filter((f) => f.endsWith('.md')).map((f) => 'docs/' + f)];
	const markers = [/TODO/i, /FIXME/i, /XXX/, /Lorem ipsum/i, /\[your name here\]/i, /\[insert/i];
	for (const f of files) {
		const content = read(f);
		for (const m of markers) {
			assert.ok(!m.test(content), `${f} contains placeholder marker: ${m}`);
		}
	}
});

test('no secrets or API keys in repo files', () => {
	const files = ['README.md', 'LICENSE', ...listDir('docs').filter((f) => f.endsWith('.md')).map((f) => 'docs/' + f)];
	const secretMarkers = [/sk-live/, /sk-test/, /AKIA[0-9A-Z]{16}/, /password\s*=\s*["'][^"']+/i, /api[_-]?key\s*=\s*["'][^"']+/i];
	for (const f of files) {
		const content = read(f);
		for (const m of secretMarkers) {
			assert.ok(!m.test(content), `${f} contains possible secret: ${m}`);
		}
	}
});

test('no .github/workflows directory', () => {
	try {
		const wf = listDir('.github/workflows');
		assert.strictEqual(wf.length, 0, '.github/workflows should be empty');
	} catch {
		// no .github directory at all is fine (pass)
	}
});
