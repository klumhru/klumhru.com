import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

// Line breaks and spacing depend on layout, so text is compared without
// whitespace, list markers or the page numbers, which come first on each page.
const squash = (text) => text.normalize('NFC').replace(/[\s•]/g, '');

export async function pdfText(bytes) {
  const pdf = await getDocument({ data: new Uint8Array(bytes), verbosity: 0 }).promise;
  let text = '';
  for (let n = 1; n <= pdf.numPages; n++) {
    const { items } = await (await pdf.getPage(n)).getTextContent();
    text += squash(items.map((item) => item.str ?? '').join('')).replace(new RegExp(`^${n}/${pdf.numPages}`), '');
  }
  return { text, pages: pdf.numPages };
}

export function htmlText(html) {
  const body = html.slice(html.indexOf('<body>')).replace(/<[^>]+>/g, '');
  return squash(body.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&'));
}
