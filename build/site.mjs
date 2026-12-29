import { escape, year } from './profile.mjs';

const article = ({ heading, text }) => `<article>
<h3>${escape(heading)}</h3>
${text.map((paragraph) => `<p>${escape(paragraph)}</p>`).join('\n')}
</article>`;

const service = ({ heading, text }) => `<div><h3>${escape(heading)}</h3><p>${escape(text)}</p></div>`;

// The page lists each employer once, even where the CV has several roles there.
function employers(roles) {
  const list = [];
  for (const role of roles) {
    const last = list.at(-1);
    if (last?.company === role.company) last.start = role.start;
    else list.push({ company: role.company, start: role.start, end: role.end, line: role.site ?? role.title });
  }
  return list;
}

const employer = ({ company, start, end, line }) =>
  `<li><h3>${escape(company)}</h3><span>${year(start)} to ${end ? year(end) : 'now'}</span><p>${escape(line)}</p></li>`;

const person = ({ site, links, roles }) => JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  alternateName: site.plain_name,
  url: 'https://klumhru.com/',
  image: 'https://klumhru.com/hogni-gylfason.jpg',
  jobTitle: roles[0].title,
  worksFor: { '@type': 'Organization', name: roles[0].company },
  sameAs: [links.linkedin, links.github],
}).replace(/</g, '\\u003c');

export function renderSite(profile) {
  const { site } = profile;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(site.title)}</title>
<meta name="description" content="${escape(site.description)}">
<link rel="canonical" href="https://klumhru.com/">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/schibsted-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<meta name="theme-color" content="#dcddde" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#17191b" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="profile">
<meta property="og:title" content="${escape(site.title)}">
<meta property="og:description" content="${escape(site.preview_description)}">
<meta property="og:url" content="https://klumhru.com/">
<meta property="og:image" content="https://klumhru.com/hogni-gylfason.jpg">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${person(profile)}</script>
<style>
@font-face{font-family:"Schibsted Grotesk";font-weight:400 800;font-display:swap;src:url(/schibsted-grotesk.woff2) format("woff2")}
:root{color-scheme:light;--bg:#dcddde;--ink:#17191b;--soft:#474b4f;--line:#a9acaf;--dim:1}
@media (prefers-color-scheme:dark){:root{color-scheme:dark;--bg:#17191b;--ink:#eceded;--soft:#b3b7ba;--line:#45494d;--dim:.84}}
*{box-sizing:border-box;min-width:0}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:18px/1.55 "Schibsted Grotesk",system-ui,sans-serif}
h1,h2,h3,p,ol{margin:0;padding:0}
p{text-wrap:pretty}
a{color:inherit;text-underline-offset:.2em;text-decoration-thickness:1px}
a:hover{text-decoration-thickness:3px}
a:focus-visible{outline:3px solid currentColor;outline-offset:4px}
header{position:relative}
header img{display:block;width:100%;height:auto;aspect-ratio:2/1;max-height:960px;object-fit:cover;object-position:0 50%;filter:brightness(var(--dim))}
.intro{position:absolute;inset:0 4% 0 54%;display:flex;flex-direction:column;justify-content:center;gap:24px;color:#101214}
h1{font-size:clamp(56px,7.4vw,112px);line-height:1;letter-spacing:-.035em;font-weight:800}
.intro p{max-width:30em;font-size:clamp(19px,1.7vw,24px);line-height:1.45;font-weight:500}
.links{display:flex;flex-wrap:wrap;align-items:center;gap:4px 28px;font-weight:700}
.links a{display:inline-flex;align-items:center;min-height:48px}
.links .main{padding:0 22px;background:#f7c600;color:#101214;text-decoration:none}
.links .main:hover{background:#ffd931}
main{max-width:1168px;margin:auto;padding:88px 24px 104px;display:grid;gap:96px}
section{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:24px 64px}
h2{font-size:34px;line-height:1.1;letter-spacing:-.02em;font-weight:800}
h3{font-size:22px;line-height:1.3;font-weight:700}
section p{max-width:62ch;color:var(--soft)}
.now p:first-child{max-width:none;margin-bottom:20px;color:var(--ink);font-size:clamp(22px,2.3vw,30px);line-height:1.35;font-weight:500}
.stack{display:grid;gap:32px}
.stack h3{margin-bottom:6px}
.stack p+p{margin-top:12px}
.work{gap:44px}
.work h3{font-size:clamp(24px,2.3vw,30px);line-height:1.2;letter-spacing:-.015em;margin-bottom:10px}
ol{list-style:none}
li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 32px;padding:16px 0;border-top:1px solid var(--line)}
li p{grid-column:1/-1;color:var(--ink)}
li span{grid-area:1/2;color:var(--soft);font-variant-numeric:tabular-nums}
footer{background:#f7c600;color:#101214}
footer div:first-child{max-width:1168px;margin:auto;padding:72px 24px;display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:32px 64px}
footer h2{flex:1 1 300px;max-width:13em;font-size:clamp(36px,4.6vw,60px);line-height:1.02;letter-spacing:-.03em}
footer .links{font-size:20px}
@media (max-width:899px){
header img{aspect-ratio:1/1;object-position:17% 0;max-height:none}
.intro{position:static;color:var(--ink);padding:32px 24px 8px}
main{padding:72px 24px 88px;gap:80px}
section{grid-template-columns:minmax(0,1fr)}
}
@media (min-width:560px) and (max-width:899px){header img{aspect-ratio:3/2;object-position:0 0}}
</style>
</head>
<body>
<header>
<img src="/hogni-gylfason.jpg" width="1200" height="600" fetchpriority="high" alt="Black and white portrait of ${escape(site.name)}">
<div class="intro">
<h1>${escape(site.name)}</h1>
<p>${escape(site.intro)}</p>
<div class="links"><a class="main" href="${escape(profile.links.linkedin)}">Message me on LinkedIn</a><a href="/hogni-gylfason-cv.pdf" download>Download my CV</a></div>
</div>
</header>
<main>
<section>
<h2>What I'm doing now</h2>
<div class="now">
${site.now.map((text) => `<p>${escape(text)}</p>`).join('\n')}
</div>
</section>
<section>
<h2>Selected work</h2>
<div class="stack work">
${site.work.map(article).join('\n')}
</div>
</section>
<section>
<h2>What I do</h2>
<div class="stack">
${site.services.map(service).join('\n')}
</div>
</section>
<section>
<h2>Where I've worked</h2>
<ol>
${employers(profile.roles).map(employer).join('\n')}
</ol>
</section>
</main>
<footer><div>
<h2>${escape(site.closing)}</h2>
<div class="links"><a href="${escape(profile.links.linkedin)}">LinkedIn</a><a href="/hogni-gylfason-cv.pdf" download>Download my CV</a></div>
</div></footer>
</body>
</html>
`;
}
