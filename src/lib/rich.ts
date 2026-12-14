// Small inline formatting for text edited in the CMS. Everything else is escaped.
//   **bold**   [[orange word]]   ((green word))   [link text](https://...)
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function rich(text: string | undefined): string {
  if (!text) return '';
  return esc(text)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/\[\[(.+?)\]\]/g, '<span class="o">$1</span>')
    .replace(/\(\((.+?)\)\)/g, '<span class="g">$1</span>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|mailto:[^)\s]+)\)/g, '<a href="$2">$1</a>');
}
