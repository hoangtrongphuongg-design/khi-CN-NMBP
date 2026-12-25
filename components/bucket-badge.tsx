import { Circle, CircleDot } from "lucide-react";

export type BottleBucket = "full" | "empty";

export function bucketLabel(bucket: unknown) {
  return bucket === "full" ? "Chai đầy" : "Chai rỗng";
}

/** Nhãn tình trạng chai trả: có cả biểu tượng và chữ, không chỉ dựa vào màu. */
export function BucketBadge({ bucket }: { bucket: unknown }) {
  const full = bucket === "full";
  const Icon = full ? CircleDot : Circle;
  return <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-0.5 text-xs font-bold ${full ? "bg-green-50 text-[var(--success)]" : "bg-slate-100 text-[var(--neutral)]"}`}><Icon size={13} aria-hidden="true"/>{bucketLabel(bucket)}</span>;
}
