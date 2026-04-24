export default function MetricCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value?: number;
}) {
  return (
    <div className="bg-card rounded-2xl p-4 shadow-sm flex items-center justify-between">
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-2xl font-semibold mt-1">{value ?? 0}</p>
      </div>

      <div className="bg-muted p-2 rounded-xl">{icon}</div>
    </div>
  );
}
