import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function TagBadge({ name, active = false }: { name: string; active?: boolean }) {
  return (
    <Badge
      variant={active ? "default" : "outline"}
      className={cn(
        "h-8 rounded-full px-3 text-sm",
        active ? "bg-primary text-primary-foreground" : "border-primary/15 bg-surface text-primary/70",
      )}
    >
      {name}
    </Badge>
  );
}
