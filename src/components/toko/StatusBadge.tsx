import type { SnakeStatus } from "@/lib/data/types";
import { STATUS_LABEL } from "@/lib/status";

const STYLE: Record<SnakeStatus, string> = {
  ready: "bg-sage text-olive",
  ditahan: "bg-amber-soft text-[#a24a12]",
  po: "bg-ink text-logo-cream",
  sold: "bg-[#e4ddd2] text-ink-soft",
};

export function StatusBadge({ status, className = "" }: { status: SnakeStatus; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold ${STYLE[status]} ${className}`}>
      {STATUS_LABEL[status]}
    </span>
  );
}
