import Link from "next/link";
import type { ReactNode } from "react";

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

export function LegalPage({ title, intro, updated, sections }: { title: string; intro: string; updated: string; sections: LegalSection[] }) {
  return (
    <>
      <section className="bg-carbon pt-32 lg:pt-44">
        <div className="mx-auto max-w-[1600px] px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24">
          <h1 className="display display-lg">{title}</h1>
          <p className="mt-6 max-w-xl text-lg text-bone/75">{intro}</p>
          <p className="label mt-6 text-ash">Last updated {updated}</p>
        </div>
      </section>
      <section className="bg-bone text-carbon">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-24">
          <nav aria-label="On this page" className="lg:col-span-3">
            <ul className="space-y-1 lg:sticky lg:top-28">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="ulink block py-1.5 text-sm text-stone hover:text-carbon">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="max-w-3xl space-y-12 lg:col-span-8 lg:col-start-5">
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-28">
                <h2 className="display display-sm !text-[1.35rem]">{s.title}</h2>
                <div className="prose-k mt-4 space-y-4 text-stone [&_a]:text-carbon [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">{s.body}</div>
              </section>
            ))}
            <p className="border-t border-carbon/20 pt-8 text-sm text-stone">
              Questions about this page? <Link href="/contact" className="underline underline-offset-4">Contact us</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
