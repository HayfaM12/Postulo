export function Table({ head, children }: { head?: string[]; children: React.ReactNode }) {
  return (
    <table className="w-full border-collapse text-[13.5px]">
      {head && head.length > 0 ? (
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} className="text-left font-display font-semibold text-[11.5px] tracking-wider uppercase text-muted px-4 py-3 border-b border-line">
                {h}
              </th>
            ))}
          </tr>
        </thead>
      ) : null}
      <tbody>{children}</tbody>
    </table>
  );
}
