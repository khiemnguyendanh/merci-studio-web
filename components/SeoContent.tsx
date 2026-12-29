import type { ContentLink, ContentSection, PriceTable, ServiceContent } from '@/lib/service-content';

// Khối chữ của trang dịch vụ. Không có 'use client': bản server và bản trình duyệt
// (HomeClient) cùng dựng từ đây nên nội dung luôn trùng nhau.

const H2 = 'font-serif text-2xl font-semibold leading-snug text-[#2b241e] md:text-3xl';

export function PriceList({ table }: { table: PriceTable }) {
  return (
    <div className="mt-4">
      <table className="w-full border-collapse text-left text-base md:text-lg">
        <caption className="pb-3 text-left text-base text-[#7d6a52]">{table.caption}</caption>
        <tbody>
          {table.rows.map((r) => (
            <tr key={r.name} className="border-t border-[#d9d0c3] align-baseline">
              <th scope="row" className="py-3 pr-4 font-semibold text-[#2b241e]">
                {r.name}
                {r.note && <span className="mt-0.5 block text-base font-normal text-[#5c5044]">{r.note}</span>}
              </th>
              <td className="whitespace-nowrap py-3 text-right font-semibold text-[#7a5c44]">{r.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {table.footnote && <p className="mt-3 text-base leading-7 text-[#7d6a52]">{table.footnote}</p>}
    </div>
  );
}

export function Sections({ sections }: { sections: ContentSection[] }) {
  return <>{sections.map((s) => (
    <section key={s.h2}>
      <h2 className={H2}>{s.h2}</h2>
      {s.p?.map((p) => <p key={p} className="mt-3 text-lg leading-8 text-[#463a2f]">{p}</p>)}
      {s.ul && <ul className="mt-3 list-disc space-y-2 pl-6 text-lg leading-8 text-[#463a2f]">{s.ul.map((li) => <li key={li}>{li}</li>)}</ul>}
      {s.price && <PriceList table={s.price} />}
    </section>
  ))}</>;
}

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  if (!faqs.length) return null;
  return (
    <section>
      <h2 className={H2}>Câu hỏi thường gặp</h2>
      <dl className="mt-4 divide-y divide-[#d9d0c3] border-y border-[#d9d0c3]">
        {faqs.map((f) => (
          <div key={f.q} className="py-4">
            <dt className="text-lg font-semibold text-[#2b241e]">{f.q}</dt>
            <dd className="mt-1.5 text-lg leading-8 text-[#463a2f]">{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function LinkList({ links, title = 'Xem thêm' }: { links: ContentLink[]; title?: string }) {
  if (!links.length) return null;
  return (
    <nav aria-label={title}>
      <h2 className={H2}>{title}</h2>
      <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.href}><a href={l.href} className="block py-2 text-lg text-[#7a5c44] underline underline-offset-4">{l.label}</a></li>
        ))}
      </ul>
    </nav>
  );
}

/** Phần chữ dưới danh sách album/video của các mục sẵn có. */
export default function SeoContent({ content }: { content?: ServiceContent }) {
  if (!content) return null;
  return (
    <div className="mx-auto mt-14 max-w-3xl space-y-12 border-t border-[#d9d0c3] pt-12">
      <Sections sections={content.sections} />
      <FaqList faqs={content.faqs} />
      <LinkList links={content.links} />
    </div>
  );
}
