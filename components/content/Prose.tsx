import { marked } from 'marked';

marked.setOptions({ gfm: true, breaks: false });

/**
 * Rendert Markdown aus den Content-Dateien. Server-seitig, kein Client-JS.
 * Die Inhalte stammen ausschließlich aus dem Repository, nicht von Nutzereingaben.
 */
export default function Prose({ md, className = '' }: { md: string; className?: string }) {
  const html = marked.parse(md, { async: false }) as string;
  return <div className={`prose ${className}`.trim()} dangerouslySetInnerHTML={{ __html: html }} />;
}
