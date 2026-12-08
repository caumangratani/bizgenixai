import { docFontClass } from '../_kit/docFonts';
import '../_kit/doc-page.css';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className={docFontClass}>{children}</div>;
}
