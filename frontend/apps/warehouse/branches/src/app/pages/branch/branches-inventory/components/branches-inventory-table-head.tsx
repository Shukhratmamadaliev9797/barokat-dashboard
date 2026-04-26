export function BranchesInventoryTableHead() {
  return (
    <thead>
      <tr
        style={{
          backgroundColor:
            'color-mix(in srgb, var(--color-panel-strong) 92%, white 8%)',
        }}
      >
        <HeadCell align="left">#</HeadCell>
        <HeadCell align="left">Mahsulot</HeadCell>
        <HeadCell align="right">Qoldiq</HeadCell>
        <HeadCell align="right">Ombordan olingan narx</HeadCell>
        <HeadCell align="right">Sotish narxi</HeadCell>
        <HeadCell align="center">Actions</HeadCell>
      </tr>
    </thead>
  );
}

type HeadCellProps = {
  children: string;
  align: 'left' | 'right' | 'center';
};

function HeadCell({ children, align }: HeadCellProps) {
  return (
    <th
      className="px-4 py-3 text-sm font-semibold"
      style={{
        textAlign: align,
        color: 'var(--color-text-muted)',
        borderBottom: '1px solid var(--color-slate-border)',
      }}
    >
      {children}
    </th>
  );
}
