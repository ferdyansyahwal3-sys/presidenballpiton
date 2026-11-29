import { CheckCircle2, Clock, Hourglass, Ban } from "lucide-react";
import type { SnakeStatus } from "@/lib/data/types";
import { STATUS_LABEL } from "@/lib/status";

const STYLE: Record<SnakeStatus, { cls: string; Icon: typeof Clock }> = {
  ready: { cls: "bg-olive text-cream", Icon: CheckCircle2 },
  ditahan: { cls: "bg-caramel text-cream", Icon: Clock },
  po: { cls: "border border-brown text-brown bg-cream-soft", Icon: Hourglass },
  sold: { cls: "bg-brown text-cream", Icon: Ban },
};

export function StatusBadge({ status, className = "" }: { status: SnakeStatus; className?: string }) {
  const { cls, Icon } = STYLE[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${cls} ${className}`}>
      <Icon size={14} aria-hidden="true" />
      {STATUS_LABEL[status]}
    </span>
  );
}
