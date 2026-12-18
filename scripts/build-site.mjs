// Builds the website in docs/ from skills/*/SKILL.md, site/terms.json and examples/.
// Run: node scripts/build-site.mjs
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync } from 'node:fs';

const root = new URL('..', import.meta.url).pathname;
const out = root + 'docs/';
const repo = 'https://github.com/grzlz/design';
const esc = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Read what Claude reads: the definition and rules in each SKILL.md.
function readSkill(id) {
	const text = readFileSync(`${root}skills/${id}/SKILL.md`, 'utf8');
	const [, front, body] = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
	const meta = (k) => front.match(new RegExp(`^\\s*${k}: (.*)$`, 'm'))?.[1];
	const blocks = body.trim().split(/\n(?=#+ )/);
	const title = blocks[0].match(/^# (.*)/)[1];
	const definition = blocks[0].replace(/^# .*\n/, '').trim();
	const rules = blocks.slice(1).map((b) => ({
		kind: b.match(/^## (.*)/)[1],
		items: [...b.matchAll(/^- (.*)$/gm)].map((m) => m[1]),
	}));
	return { title, definition, rules, version: meta('version'), status: meta('status') };
}

const terms = JSON.parse(readFileSync(root + 'site/terms.json', 'utf8')).map((t) => ({ ...t, ...readSkill(t.id) }));

const shot = (t, v, label, alt) => `
		<figure>
			<a href="examples/${t.id}/${v}.html"><img src="examples/${t.id}/${v}.jpg" alt="${esc(alt)}" width="1440" height="900" loading="lazy"></a>
			<figcaption><b>${label}</b> <a href="examples/${t.id}/${v}.html">Open the page</a></figcaption>
		</figure>`;

const section = (t) => `
<section id="${t.id}" style="--bg:${t.bg};--ink:${t.ink};--accent:${t.accent}">
	<div class="wrap">
		<p class="meta">Version ${esc(t.version)}, ${esc(t.status)}</p>
		<h2>${esc(t.title)}</h2>
		<div class="entry">
			<p class="def">${esc(t.definition)}</p>
			<div class="rules">${t.rules
				.map((r) => `
				<h3>${esc(r.kind)}</h3>
				<ul>${r.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`)
				.join('')}
				<p><a href="${repo}/blob/main/skills/${t.id}/SKILL.md">Read the skill</a></p>
			</div>
		</div>
		<p class="brief">Same brief, same model, asked for “${esc(t.title)}”: a landing page for The Lending Shed, a made-up tool library.</p>
		<div class="pair">${shot(t, 'without', 'Without the definition', t.without)}${shot(t, 'with', 'With the definition', t.with)}
		</div>
	</div>
</section>`;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Design vocabulary</title>
<meta name="claude:search" content="A one-page visual dictionary of three design words, minimalist, radical new design and infographic website, each with its definition, its rules and a side-by-side of a page an AI made without and with that definition. Each word is set in a full-width band in the colours of its example page. Ends with how to install the words as Claude Code skills.">
<meta name="description" content="What I mean by minimalist, radical new design and infographic website, written as Claude Code skills.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;600&display=swap">
<style>
:root{color-scheme:light dark;--paper:light-dark(#fff,#111);--text:light-dark(#111,#eee);--soft:light-dark(#555,#aaa)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--paper);color:var(--text);font:17px/1.55 Inter,system-ui,sans-serif;overflow-x:clip}
a{color:inherit;text-underline-offset:3px}
a:focus-visible,button:focus-visible{outline:3px solid currentColor;outline-offset:3px}
.wrap{max-width:1240px;margin:0 auto;padding:0 clamp(16px,4vw,48px)}
h1,h2{font-family:"Instrument Serif",Georgia,serif;font-weight:400;line-height:1;margin:0;letter-spacing:-.01em}
header.wrap{padding-top:clamp(40px,8vw,96px);padding-bottom:clamp(32px,6vw,64px)}
h1{font-size:clamp(48px,9vw,120px)}
h1 i{display:block}
.lede{font-size:clamp(19px,2vw,23px);max-width:34em;margin:24px 0 32px}
nav{display:flex;flex-wrap:wrap;gap:10px}
nav a{display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:99px;text-decoration:none;font-weight:600;background:var(--bg);color:var(--ink)}
nav a.plain{background:none;color:var(--text);border:1.5px solid var(--text)}
section{background:var(--bg);color:var(--ink);padding:clamp(48px,8vw,104px) 0}
.meta{margin:0 0 8px;font-size:14px}
h2{font-size:clamp(56px,11vw,152px)}
.entry{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:clamp(24px,5vw,72px);margin:clamp(24px,4vw,48px) 0}
.def{font-family:"Instrument Serif",Georgia,serif;font-size:clamp(26px,3.2vw,40px);line-height:1.15;margin:0}
.rules h3{font-size:15px;margin:0 0 6px}
.rules ul{margin:0 0 20px;padding-left:1.1em}
.rules li{margin-bottom:6px}
.rules li::marker{color:var(--accent)}
.rules p{margin:0;font-weight:600}
.brief{margin:0 0 16px;font-weight:600}
.pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(16px,2.5vw,32px)}
figure{margin:0}
figure img{display:block;width:100%;height:auto;border-radius:10px;box-shadow:0 1px 2px rgb(0 0 0/.15),0 12px 32px -12px rgb(0 0 0/.35)}
figure:last-child img{outline:4px solid var(--ink);outline-offset:5px}
figcaption{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-top:14px;font-size:15px}
#install{padding:clamp(48px,8vw,104px) 0}
#install h2,#about h2{font-size:clamp(40px,6vw,72px);margin-bottom:24px}
.cmds{display:grid;gap:10px;max-width:760px}
.cmd{display:flex;align-items:center;gap:12px;background:light-dark(#f1f1f1,#1d1d1d);border-radius:10px;padding:8px 8px 8px 18px}
.cmd code{flex:1;font:15px/1.4 ui-monospace,Menlo,monospace;overflow-wrap:anywhere}
.cmd button{font:600 14px Inter,system-ui,sans-serif;min-height:44px;padding:0 16px;border-radius:8px;border:0;background:var(--text);color:var(--paper);cursor:pointer}
.cols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(24px,5vw,72px)}
.cols p{margin:0 0 14px;max-width:34em}
#about{padding:0 0 clamp(48px,8vw,104px)}
footer.wrap{border-top:1px solid light-dark(#ddd,#333);padding-top:24px;padding-bottom:40px;font-size:15px;color:var(--soft)}
@media(max-width:760px){.entry,.pair,.cols{grid-template-columns:minmax(0,1fr)}}
</style>
</head>
<body>
<header class="wrap">
	<h1>What I mean <i>when I say…</i></h1>
	<p class="lede">Ask an AI for a minimalist page and you get its idea of minimalist. These are mine, each written as a skill that Claude can follow.</p>
	<nav>${terms.map((t) => `<a href="#${t.id}" style="--bg:${t.bg};--ink:${t.ink}">${esc(t.title)}</a>`).join('')}<a class="plain" href="#install">Install</a></nav>
</header>
${terms.map(section).join('\n')}
<div id="install" class="wrap">
	<h2>Use them in Claude Code</h2>
	<p>Run these one at a time:</p>
	<div class="cmds">${['/plugin marketplace add grzlz/design', '/plugin install design-vocabulary@grzlz-design']
		.map((c) => `<div class="cmd"><code>${esc(c)}</code><button type="button" data-copy="${esc(c)}">Copy</button></div>`)
		.join('')}
	</div>
	<p>Then ask for what you want, such as “Design a minimalist landing page for my bakery.” To use just one word, copy its folder from <a href="${repo}/tree/main/skills">skills/</a> into <code>~/.claude/skills/</code>.</p>
</div>
<div id="about" class="wrap">
	<h2>Where these come from</h2>
	<div class="cols">
		<div>
			<p>I gave AI models the same design briefs, looked at what came back, and noted what matched the word in my head and what didn't. Those notes became the rules.</p>
			<p>Then a new brief, a landing page for a made-up tool library, went to Claude Opus 5.5 twice for each word: once with the bare word, once with the definition. I picked the page with the definition all three times.</p>
		</div>
		<div>
			<p>They are still drafts. I've only tested them on landing pages with one model, and I knew which page was which when I picked.</p>
			<p>They describe one person's taste. If your minimalist is different, copy a skill and change the rules.</p>
		</div>
	</div>
</div>
<footer class="wrap"><a href="${repo}">Source on GitHub</a> · MIT license</footer>
<script>
{
	for (const b of document.querySelectorAll('[data-copy]')) {
		b.addEventListener('click', async () => {
			try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; }
			catch { b.textContent = 'Select and copy'; }
			setTimeout(() => (b.textContent = 'Copy'), 2000);
		});
	}
}
</script>
</body>
</html>
`;

rmSync(out, { recursive: true, force: true });
mkdirSync(out);
cpSync(root + 'examples', out + 'examples', { recursive: true });
writeFileSync(out + 'index.html', html);
writeFileSync(out + '.nojekyll', '');
console.log(`Wrote docs/ with ${terms.length} terms`);
