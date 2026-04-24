import { Separator } from "./ui/separator";

export default function SectionSeparator({
  label,
  description,
}: {
  label: string;
  description?: string;
}) {
  return (
    <div className="w-full text-start space-y-4 py-6">
      <h2>{label}</h2>
      <Separator />
      <span className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </span>
    </div>
  );
}
