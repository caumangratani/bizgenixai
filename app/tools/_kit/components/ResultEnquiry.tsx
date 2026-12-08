'use client';

const KEY = 'bgx-enquiry-prefill';

/** Scrolls to the page enquiry and pre-fills the message. Nothing is sent until the visitor submits that form. */
export function ResultEnquiry({ line, prefill, button = 'Get a free 15-minute review' }: { line: string; prefill: string; button?: string }) {
  return (
    <aside className="ba-enquiry">
      <p>{line}</p>
      <a className="ba-btn" href="#enquiry" onClick={(event) => {
        event.preventDefault();
        try { sessionStorage.setItem(KEY, prefill); } catch { /* private mode */ }
        window.dispatchEvent(new CustomEvent('bgx-enquiry', { detail: { prefill } }));
        if (window.location.hash !== '#enquiry') window.location.hash = 'enquiry';
        document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }}>{button}</a>
    </aside>
  );
}
