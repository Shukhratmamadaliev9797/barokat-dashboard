type Props = {
  label: string;
  value: string;
};

export function InfoBlock({ label, value }: Props) {
  return (
    <div className="pos-info-block">
      <div className="pos-info-label">{label}</div>
      <div className="pos-info-value">{value}</div>
    </div>
  );
}
