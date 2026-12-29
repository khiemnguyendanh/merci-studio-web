import type { ReactNode } from 'react';
import { createLinker } from '@/lib/internal-links';

// Dựng nội dung bài viết (markdown rút gọn) cho CẢ bản server lẫn bản trình duyệt:
// ##, ###, danh sách, đánh số, bảng, ảnh, **đậm**, [link](url) và link nội bộ tự động.
// Hai bên dùng chung một nơi nên Google và khách thấy cùng một bài.

const SAFE_HREF = /^(https:\/\/|\/(?!\/)|tel:|mailto:)/;

function inline(text: string, link: ReturnType<typeof createLinker> | null): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g).filter(Boolean).map((token, i) => {
    const md = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(token);
    if (md) return SAFE_HREF.test(md[2]) ? <a key={i} href={md[2]} className="text-[#7a5c44] underline underline-offset-4">{md[1]}</a> : md[1];
    const bold = /^\*\*([^*]+)\*\*$/.exec(token);
    const body = (bold ? bold[1] : token).replace(/\*\*/g, '').replace(/(^|\s)\*([^*\s][^*]*)\*/g, '$1$2');
    const nodes = link
      ? link(body).map((p, j) => p.href ? <a key={j} href={p.href} className="text-[#7a5c44] underline underline-offset-4">{p.text}</a> : p.text)
      : body;
    return bold ? <strong key={i}>{nodes}</strong> : <span key={i}>{nodes}</span>;
  });
}

export default function BlogBody({ content, path = '' }: { content: string; path?: string }) {
  const link = createLinker(path);
  const blocks: ReactNode[] = [];
  let list: { ordered: boolean; items: ReactNode[] } | null = null;
  let table: string[][] = [];

  const flush = () => {
    const key = `f${blocks.length}`;
    if (list) {
      blocks.push(list.ordered
        ? <ol key={key} className="list-decimal space-y-2 pl-6">{list.items.map((li, i) => <li key={i}>{li}</li>)}</ol>
        : <ul key={key} className="list-disc space-y-2 pl-6">{list.items.map((li, i) => <li key={i}>{li}</li>)}</ul>);
      list = null;
    }
    if (table.length) {
      const [head, ...rows] = table;
      blocks.push(
        <div key={key} className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-base">
            <thead><tr>{head.map((c, i) => <th key={i} className="border border-[#d9d0c3] bg-[#f1ebe0] p-3 font-semibold">{inline(c, null)}</th>)}</tr></thead>
            <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className="border border-[#d9d0c3] p-3 align-top">{inline(c, null)}</td>)}</tr>)}</tbody>
          </table>
        </div>
      );
      table = [];
    }
  };
  const push = (ordered: boolean, text: string) => {
    if (list && list.ordered !== ordered) flush();
    if (!list) list = { ordered, items: [] };
    list.items.push(inline(text, link));
  };

  for (const raw of content.replace(/\r/g, '').split('\n')) {
    const line = raw.trim();
    if (/^\|.*\|$/.test(line)) {
      if (list) flush();
      if (!/^\|[\s:|-]+\|$/.test(line)) table.push(line.slice(1, -1).split('|').map((c) => c.trim()));
      continue;
    }
    if (table.length) flush();
    if (!line) continue;
    const bullet = /^[-*•]\s+(.+)$/.exec(line);
    if (bullet) { push(false, bullet[1]); continue; }
    const image = /^!\[([^\]]*)\]\(([^)\s]+)\)$/.exec(line);
    const heading = /^(#{1,4})\s+(.+)$/.exec(line);
    const ordered = /^\d+[.)]\s+(.+)$/.exec(line);
    if (ordered && ordered[1].length < 400) { push(true, ordered[1]); continue; }
    flush();
    const key = `b${blocks.length}`;
    if (image) {
      if (!/^https:\/\//.test(image[2])) continue;
      blocks.push(
        <figure key={key} className="my-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image[2]} alt={image[1]} loading="lazy" decoding="async" referrerPolicy="no-referrer" className="w-full rounded-2xl" />
          {image[1] && <figcaption className="mt-2 text-center text-sm text-[#7d6a52]">{image[1]}</figcaption>}
        </figure>
      );
    } else if (heading) {
      const text = heading[2].replace(/\*\*/g, '');
      if (heading[1].length === 1) continue; // "# " trùng với H1 của trang
      blocks.push(heading[1].length === 2
        ? <h2 key={key} className="pt-5 font-serif text-2xl font-semibold leading-snug text-[#2b241e] md:text-3xl">{text}</h2>
        : <h3 key={key} className="pt-3 font-serif text-xl font-semibold leading-snug text-[#2b241e] md:text-2xl">{text}</h3>);
    } else {
      blocks.push(<p key={key}>{inline(line, link)}</p>);
    }
  }
  flush();
  return <>{blocks}</>;
}
