import { Badge } from "@/components/ui/badge";
import { STATUS_LABELS } from "@/lib/status-labels";

export function StatusBadge({ status }: { status: string }) {
  const item = STATUS_LABELS[status] || { label: status, tone: "neutral" as const };
  return <Badge tone={item.tone}>{item.label}</Badge>;
}
