import { escape, year } from './profile.mjs';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const withMonth = (date) => `${MONTHS[Number(date.slice(5, 7)) - 1]} ${year(date)}`;

function dates({ start, end, cv_months: months }) {
  const show = months ? withMonth : year;
  const from = show(start);
  const to = end ? show(end) : 'present';
  return from === to ? from : `${from} to ${to}`;
}

const bullets = (items) => `<ul>\n${items.map((item) => `<li>${item}</li>`).join('\n')}\n</ul>`;
const link = (url) => `<a href="${escape(url)}">${escape(url.replace(/^https:\/\/(www\.)?|\/$/g, ''))}</a>`;

const role = (item) => `<section class="role">
<h3>${escape(`${item.title}, ${item.company} · ${item.city} · ${dates(item)}`)}</h3>
${bullets(item.cv.map(escape))}
</section>`;

export function renderCv({ cv, links, roles, earlier_roles: earlier, education, languages }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${escape(cv.name)} CV</title>
<style>
@font-face{font-family:"Schibsted Grotesk";font-weight:400;src:url(400.woff2) format("woff2")}
@font-face{font-family:"Schibsted Grotesk";font-weight:700;src:url(700.woff2) format("woff2")}
@page{size:A4;margin:16mm 18mm 18mm;@bottom-right{content:counter(page) " / " counter(pages);font:8pt "Schibsted Grotesk";color:#474b4f}}
body{margin:0;color:#17191b;font:10.5pt/1.5 "Schibsted Grotesk",sans-serif}
h1,h2,h3,p,ul{margin:0;padding:0}
h1{font-size:25pt;line-height:1.1;letter-spacing:-.025em;font-weight:700}
h2{margin:20pt 0 7pt;font-size:14.5pt;line-height:1.2;letter-spacing:-.01em;font-weight:700;break-after:avoid}
h3{margin:14pt 0 5pt;font-size:11.25pt;line-height:1.3;font-weight:700;break-after:avoid}
h2+.role h3{margin-top:0}
p+p{margin-top:5pt}
.headline{margin-top:7pt;font-weight:700}
a{color:inherit;text-underline-offset:.2em}
ul{padding-left:13pt}
li{padding-left:2pt;margin-bottom:2.5pt}
li::marker{content:"•  "}
.role{break-inside:avoid}
b{font-weight:700}
</style>
</head>
<body>
<h1>${escape(cv.name)}</h1>
<p class="headline">${escape(cv.headline)}</p>
<p>${escape(cv.location)} · ${link(links.linkedin)} · ${link(links.site)}</p>
<h2>Profile</h2>
<p>${escape(cv.profile)}</p>
<h2>Core skills</h2>
${bullets(cv.skills.map(({ area, detail }) => `<b>${escape(area)}:</b> ${escape(detail)}`))}
<h2>Experience</h2>
${roles.map(role).join('\n')}
<section class="role">
<h3>Earlier roles</h3>
${bullets(earlier.map((item) => `<b>${escape(`${item.title}, ${item.company}`)}:</b> ${escape(`${item.cv}, ${dates(item)}`)}`))}
</section>
<h2>Education and languages</h2>
<p>${escape(`${education.school}, ${education.city} · ${education.subject}, ${dates(education)}`)}</p>
<p>${escape(languages)}</p>
</body>
</html>
`;
}
