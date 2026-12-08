export function RulesChecked({ checked, sources }: { checked: string; sources: { label: string; href: string }[] }) {
  const [y, m, d] = checked.split('-');
  const shown = d && m && y ? `${Number(d)} ${['', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][Number(m)]} ${y}` : checked;
  return (
    <aside className="ba-card ba-sources">
      <h2>Rules last checked</h2>
      <p>Rules last checked on {shown}. Rates and dates live in one table per tool. This is a helper, not legal or tax advice.</p>
      <ul>
        {sources.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer">{source.label}</a></li>)}
      </ul>
    </aside>
  );
}
