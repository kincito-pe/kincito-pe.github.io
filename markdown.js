/* Small, intentionally bounded Markdown renderer. Raw HTML stays text.
   URLs are restricted; syntax highlighting never interprets code as markup. */
(() => {
  'use strict';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function url(value, base, image = false) {
    try {
      const parsed = new URL(value, base);
      if (['http:', 'https:'].includes(parsed.protocol) || (location.protocol === 'file:' && parsed.protocol === 'file:')) return parsed.href;
      if (!image && parsed.protocol === 'mailto:') return parsed.href;
    } catch { /* Invalid URL is rendered as plain text. */ }
    return '';
  }
  function inline(text, base) {
    const pattern = /`([^`]+)`|!\[([^\]]*)\]\(([^\s)]+)\)|\[([^\]]+)\]\(([^\s)]+)\)|\*\*([^*]+)\*\*|\*([^*\n]+)\*/g;
    let result = '', previous = 0;
    for (const m of text.matchAll(pattern)) {
      result += escape(text.slice(previous, m.index));
      if (m[1]) result += `<code>${escape(m[1])}</code>`;
      else if (m[2] !== undefined) {
        const src = url(m[3], base, true);
        result += src ? `<figure><button class="article-image" data-image="${escape(src)}" data-title="${escape(m[2])}" aria-label="Ampliar imagen: ${escape(m[2])}"><img src="${escape(src)}" alt="${escape(m[2])}" loading="lazy" decoding="async"></button><figcaption>${escape(m[2])}</figcaption></figure>` : escape(m[2]);
      } else if (m[4]) {
        const href = url(m[5], base);
        result += href ? `<a href="${escape(href)}" target="_blank" rel="noopener noreferrer">${escape(m[4])}</a>` : escape(m[4]);
      } else if (m[6]) result += `<strong>${escape(m[6])}</strong>`;
      else if (m[7]) result += `<em>${escape(m[7])}</em>`;
      previous = m.index + m[0].length;
    }
    return result + escape(text.slice(previous));
  }
  function highlight(code, language) {
    const aliases = {py:'python',js:'javascript',sh:'bash',shell:'bash',ps1:'powershell',ts:'javascript'};
    language = aliases[language] || language;
    if (!['python','javascript','bash','powershell','sql','json'].includes(language)) return escape(code);
    const keywords = new Set(('class def return import from as if elif else for while in with try except finally raise pass True False None function const let var async await new throw null true false export default SELECT FROM WHERE JOIN ON AND OR INSERT INTO UPDATE SET CREATE TABLE ORDER BY GROUP LIMIT select from where join on and or insert into update set create table order by group limit echo then fi do done param foreach').split(' '));
    // Tokenize before escaping so a string can never create an HTML element.
    const tokens = /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#[^\n]*|\/\/[^\n]*|--[^\n]*|\b\d+(?:\.\d+)?\b|\$[A-Za-z_]\w*|\b[A-Za-z_]\w*\b)/g;
    let out = '', end = 0;
    for (const m of code.matchAll(tokens)) {
      out += escape(code.slice(end, m.index));
      const t = m[0];
      let kind = '';
      if (/^["']/.test(t)) kind = 'string';
      else if ((t.startsWith('#') && ['python','bash','powershell'].includes(language)) || (t.startsWith('//') && language === 'javascript') || (t.startsWith('--') && language === 'sql')) kind = 'comment';
      else if (/^\d/.test(t)) kind = 'number';
      else if (keywords.has(t)) kind = 'keyword';
      else if (t.startsWith('$')) kind = 'variable';
      out += kind ? `<span class="token-${kind}">${escape(t)}</span>` : escape(t);
      end = m.index + t.length;
    }
    return out + escape(code.slice(end));
  }
  function render(markdown, base = location.href) {
    const lines = String(markdown).replace(/\r\n?/g, '\n').split('\n');
    let html = '', index = 0;
    const special = line => /^(#{1,6}\s|```|~~~|[-*+]\s|\d+\.\s|>\s?|\s*$)/.test(line);
    while (index < lines.length) {
      let line = lines[index];
      if (!line.trim()) { index++; continue; }
      const fence = line.match(/^(`{3,}|~{3,})([\w+-]*)\s*$/);
      if (fence) {
        const code = []; index++;
        while (index < lines.length && !lines[index].startsWith(fence[1])) code.push(lines[index++]);
        if (index < lines.length) index++;
        const language = fence[2].toLowerCase();
        html += `<div class="code-block"><div class="code-heading"><span>${escape(language || 'text')}</span><button data-copy-code>Copiar código</button></div><pre tabindex="0"><code>${highlight(code.join('\n'), language)}</code></pre></div>`;
        continue;
      }
      const heading = line.match(/^(#{1,6})\s+(.+)$/);
      if (heading) { const level = Math.max(2, heading[1].length); html += `<h${level}>${inline(heading[2], base)}</h${level}>`; index++; continue; }
      if (/^\s*(---+|\*\*\*+)\s*$/.test(line)) { html += '<hr>'; index++; continue; }
      if (/^>/.test(line)) { const quote = []; while (index < lines.length && /^>/.test(lines[index])) quote.push(lines[index++].replace(/^>\s?/, '')); html += `<blockquote>${render(quote.join('\n'), base)}</blockquote>`; continue; }
      if (/^[-*+]\s/.test(line) || /^\d+\.\s/.test(line)) {
        const ordered = /^\d+\./.test(line), type = ordered ? 'ol' : 'ul', regex = ordered ? /^\d+\.\s/ : /^[-*+]\s/;
        html += `<${type}>`;
        while (index < lines.length && regex.test(lines[index])) html += `<li>${inline(lines[index++].replace(regex, ''), base)}</li>`;
        html += `</${type}>`; continue;
      }
      if (line.includes('|') && index + 1 < lines.length && /^\|?\s*:?-+/.test(lines[index + 1]) && lines[index + 1].includes('|')) {
        const cells = row => row.replace(/^\||\|$/g, '').split('|').map(c => c.trim());
        html += `<div class="table-scroll"><table><thead><tr>${cells(line).map(c => `<th>${inline(c, base)}</th>`).join('')}</tr></thead><tbody>`;
        index += 2;
        while (index < lines.length && lines[index].includes('|')) html += `<tr>${cells(lines[index++]).map(c => `<td>${inline(c, base)}</td>`).join('')}</tr>`;
        html += '</tbody></table></div>'; continue;
      }
      // Standalone Markdown images are block elements, never nested in paragraphs.
      if (/^!\[[^\]]*\]\([^)]+\)$/.test(line)) { html += inline(line, base); index++; continue; }
      const paragraph = [line]; index++;
      while (index < lines.length && !special(lines[index])) paragraph.push(lines[index++]);
      html += `<p>${inline(paragraph.join(' '), base)}</p>`;
    }
    return html;
  }
  window.KincitoMarkdown = {render, highlight};
})();
