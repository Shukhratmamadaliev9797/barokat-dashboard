import {
  headerCellStyle,
  headerRowStyle,
  minusHeadStyle,
  minusHeadWithBorderStyle,
  plusHeadStyle,
} from '../styles/inventory-create.styles';

export function InventoryCreateLinesTableHeader() {
  return (
    <thead
      style={{
        borderTop: '1px solid var(--color-slate-border)',
        borderBottom: '1px solid var(--color-slate-border)',
      }}
    >
      <tr style={headerRowStyle}>
        <th rowSpan={2} className="px-4 pt-2 pb-1 text-left align-top" style={headerCellStyle}>#</th>
        <th rowSpan={2} className="px-4 pt-2 pb-1 text-left align-top" style={headerCellStyle}>Kod</th>
        <th rowSpan={2} className="px-4 pt-2 pb-1 text-left align-top" style={headerCellStyle}>Mahsulot</th>
        <th rowSpan={2} className="px-4 pt-2 pb-1 text-left align-top" style={headerCellStyle}>O'lchov birligi</th>
        <th rowSpan={2} className="px-4 pt-2 pb-1 text-right align-top" style={headerCellStyle}>Qoldiq</th>
        <th rowSpan={2} className="px-4 pt-2 pb-1 text-right align-top" style={headerCellStyle}>Kirim soni</th>
        <th rowSpan={2} className="px-4 pt-2 pb-1 text-right align-top" style={headerCellStyle}>Miqdor</th>
        <th rowSpan={2} className="px-4 pt-2 pb-1 text-right align-top" style={headerCellStyle}>QADOQ</th>
        <th rowSpan={2} className="px-4 pt-2 pb-1 text-right align-top" style={headerCellStyle}>KG</th>
        <th rowSpan={2} className="px-4 pt-2 pb-1 text-right align-top" style={headerCellStyle}>DONA</th>
        <th rowSpan={2} className="px-4 pt-2 pb-1 text-right align-top" style={headerCellStyle}>Kirim narxi</th>
        <th rowSpan={2} className="px-4 pt-2 pb-1 text-right align-top" style={headerCellStyle}>Umumiy qoldiq summasi</th>
        <th className="px-4 pt-2 pb-1 text-right" style={plusHeadStyle}>Farq +</th>
        <th className="px-4 pt-2 pb-1 text-right" style={minusHeadWithBorderStyle}>Farq -</th>
        <th rowSpan={2} className="px-4 pt-2 pb-1 text-center align-top" style={minusHeadStyle}>Amal</th>
      </tr>
      <tr
        style={{
          ...headerRowStyle,
          borderTop: '1px solid var(--color-slate-border)',
        }}
      >
        <th className="px-4 py-1 text-right" style={plusHeadStyle}>Farq summasi +</th>
        <th className="px-4 py-1 text-right" style={minusHeadWithBorderStyle}>Farq summasi -</th>
      </tr>
    </thead>
  );
}
