import { marked } from 'https://cdn.jsdelivr.net/npm/marked@15/lib/marked.esm.js';
import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';

// Liste fermée : ligue.md et status.md contiennent des infos client, à ne pas publier.
const docs = { plan: 'plan.md', gantt: 'gantt.md' };
const asked = new URLSearchParams(location.search).get('doc');
const doc = Object.hasOwn(docs, asked) ? asked : 'plan';
document.querySelector(`a[href="?doc=${doc}"]`).setAttribute('aria-current', 'page');
if (doc === 'gantt') document.head.insertAdjacentHTML('beforeend', '<style>@page { size: A4 landscape } main { max-width: 297mm; min-height: 0 } @media print { pre.mermaid { margin: 0 } pre.mermaid svg { width: 100%; height: 130mm; break-inside: auto } h1 { margin-top: 0 } }</style>');

const main = document.querySelector('main');
try {
  const res = await fetch(docs[doc]);
  if (!res.ok) throw new Error(res.status);
  main.innerHTML = marked.parse(await res.text(), { breaks: true });
  main.querySelectorAll('code.language-mermaid').forEach(code => {
    code.parentElement.className = 'mermaid';
    code.parentElement.textContent = code.textContent;
  });
  mermaid.initialize({ startOnLoad: false, gantt: { useWidth: 1000, leftPadding: 130 } });
  await mermaid.run();
} catch (e) {
  main.textContent = `Impossible d'afficher ${docs[doc]} (${e.message}).`;
}
