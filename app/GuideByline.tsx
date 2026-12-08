/** One byline under the H1. Print CSS hides it, because the PDF cover carries the same line. */
export default function GuideByline() {
  return (
    <p className="gx-byline">
      Created by <a href="https://umangratani.com">Dr. CA Umang Ratani</a>, <a href="https://bizgenix.ai">Bizgenix AI</a>
    </p>
  );
}

export function PrintCover({ title }: { title: string }) {
  return (
    <section className="gx-cover">
      <div className="gx-cover-logo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/bizgenixlogo.webp" alt="Bizgenix AI" width={180} height={48} />
      </div>
      <p className="gx-cover-rule" aria-hidden="true" />
      <h2 className="gx-cover-title">{title}</h2>
      <p className="gx-cover-by">
        Created by <a href="https://umangratani.com">Dr. CA Umang Ratani</a>, <a href="https://bizgenix.ai">Bizgenix AI</a>
      </p>
    </section>
  );
}
