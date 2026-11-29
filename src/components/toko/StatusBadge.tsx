import type { SnakeStatus } from "@/lib/data/types";
import { STATUS_LABEL } from "@/lib/status";

const DOT: Record<SnakeStatus, string> = {
  ready: "bg-olive",
  ditahan: "bg-caramel",
  po: "bg-brown ring-2 ring-cream ring-offset-0",
  sold: "bg-sold",
};

export function StatusBadge({ status, className = "" }: { status: SnakeStatus; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full bg-cream/95 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-brown shadow-sm ${className}`}>
      <span className={`size-2 rounded-full ${DOT[status]}`} aria-hidden="true" />
      {STATUS_LABEL[status]}
    </span>
  );
}
