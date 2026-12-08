import React from 'react';

function renderInline(text: string): React.ReactNode[] {
  // Tokenize inline code `...`, bold **...**, and italic *...* safely without dangerouslySetInnerHTML
  const tokens: React.ReactNode[] = [];
  const regex = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index));
    }
    const raw = match[0];
    if (raw.startsWith('`') && raw.endsWith('`')) {
      tokens.push(
        <code
          key={key++}
          className="rounded-md bg-indigo-50 px-1.5 py-0.5 font-mono text-[12px] font-semibold text-indigo-800 border border-indigo-100"
        >
          {raw.slice(1, -1)}
        </code>,
      );
    } else if (raw.startsWith('**') && raw.endsWith('**')) {
      tokens.push(
        <strong key={key++} className="font-semibold text-slate-900">
          {renderInline(raw.slice(2, -2))}
        </strong>,
      );
    } else if (raw.startsWith('*') && raw.endsWith('*')) {
      tokens.push(
        <em key={key++} className="italic text-slate-700">
          {renderInline(raw.slice(1, -1))}
        </em>,
      );
    }
    lastIndex = match.index + raw.length;
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex));
  }
  return tokens;
}

export function MarkdownView({
  content,
  className = '',
}: {
  content: string;
  className?: string;
}) {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i].trimEnd();

    if (!line.trim()) {
      i++;
      continue;
    }

    // Headings (# .. ####)
    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const headingText = headingMatch[2].trim();
      if (level <= 2) {
        blocks.push(
          <h4
            key={key++}
            className="pt-2 text-sm font-bold text-slate-900 border-b border-slate-200/80 pb-1"
          >
            {renderInline(headingText)}
          </h4>,
        );
      } else {
        blocks.push(
          <h5 key={key++} className="pt-2 text-xs font-bold uppercase tracking-wide text-indigo-700">
            {renderInline(headingText)}
          </h5>,
        );
      }
      i++;
      continue;
    }

    // Blockquote
    if (line.trimStart().startsWith('> ')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trimStart().startsWith('> ')) {
        quoteLines.push(lines[i].trimStart().slice(2));
        i++;
      }
      blocks.push(
        <blockquote
          key={key++}
          className="rounded-r-xl border-l-3 border-indigo-400 bg-indigo-50/50 px-3 py-2 text-xs italic text-slate-700"
        >
          {renderInline(quoteLines.join(' '))}
        </blockquote>,
      );
      continue;
    }

    // Unordered list (- or *)
    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, '').trim());
        i++;
      }
      blocks.push(
        <ul key={key++} className="space-y-1.5 pl-4 list-disc marker:text-indigo-500">
          {items.map((item, idx) => (
            <li key={idx} className="text-[13px] leading-relaxed text-slate-700">
              {renderInline(item)}
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    // Markdown pipe table (| col1 | col2 |)
    if (
      line.trimStart().startsWith('|') &&
      i + 1 < lines.length &&
      /^\s*\|[\s:-]+\|/.test(lines[i + 1])
    ) {
      const parseCells = (rowLine: string) =>
        rowLine
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());
      const headers = parseCells(line);
      i += 2; // skip header + separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trimStart().startsWith('|')) {
        rows.push(parseCells(lines[i]));
        i++;
      }
      blocks.push(
        <div key={key++} className="overflow-x-auto my-1">
          <table className="w-auto min-w-[220px] border-collapse overflow-hidden rounded-lg border border-slate-200 text-xs">
            <thead>
              <tr className="bg-slate-100 text-slate-800">
                {headers.map((h, idx) => (
                  <th key={idx} className="border-b border-r last:border-r-0 border-slate-200 px-3 py-1.5 text-left font-bold">
                    {renderInline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, rIdx) => (
                <tr key={rIdx} className="bg-white even:bg-slate-50/70">
                  {r.map((cell, cIdx) => (
                    <td key={cIdx} className="border-t border-r last:border-r-0 border-slate-200 px-3 py-1 text-slate-700">
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    // Ordered list (1. 2. ...) with optional indented sub-bullets
    if (/^\s*\d+\.\s+/.test(line)) {
      const items: Array<{ main: string; subs: string[] }> = [];
      while (i < lines.length) {
        if (/^\s*\d+\.\s+/.test(lines[i])) {
          items.push({ main: lines[i].replace(/^\s*\d+\.\s+/, '').trim(), subs: [] });
          i++;
        } else if (items.length > 0 && /^\s{2,}[-*]\s+/.test(lines[i])) {
          items[items.length - 1].subs.push(lines[i].replace(/^\s*[-*]\s+/, '').trim());
          i++;
        } else {
          break;
        }
      }
      blocks.push(
        <ol key={key++} className="space-y-2 pl-5 list-decimal marker:font-semibold marker:text-indigo-600">
          {items.map((item, idx) => (
            <li key={idx} className="text-[13px] leading-relaxed text-slate-700">
              <span>{renderInline(item.main)}</span>
              {item.subs.length > 0 && (
                <ul className="mt-1 space-y-1 pl-4 list-disc marker:text-slate-400">
                  {item.subs.map((sub, sIdx) => (
                    <li key={sIdx} className="text-[12.5px] leading-relaxed text-slate-600">
                      {renderInline(sub)}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>,
      );
      continue;
    }

    // Paragraph
    const paraLines: string[] = [line.trim()];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,4})\s+/.test(lines[i]) &&
      !lines[i].trimStart().startsWith('> ') &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !/^\s*\|/.test(lines[i])
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    blocks.push(
      <p key={key++} className="text-[13px] leading-relaxed text-slate-700">
        {renderInline(paraLines.join(' '))}
      </p>,
    );
  }

  return <div className={`space-y-2.5 ${className}`}>{blocks}</div>;
}
