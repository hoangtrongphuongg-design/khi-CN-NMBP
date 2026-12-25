"use client";

import { useState } from "react";
import { CheckCircle2, PencilLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { bucketLabel, type BottleBucket } from "@/components/bucket-badge";

export type ReturnConfirmItem = { id: string; name: string; unit: string; requestedQty: number; bucket: BottleBucket };

/**
 * Thủ kho nhận chai trả: số lượng và tình trạng đầy/rỗng do nhóm khai, Thủ kho chỉ xác nhận lại.
 * Chỉ khi hàng thực nhận khác phiếu mới mở phần sửa.
 */
export function ReturnConfirmForm({ requestId, items }: { requestId: string; items: ReturnConfirmItem[] }) {
  const [editing, setEditing] = useState(false);
  return <form action="/api/internal" method="post" className="w-full rounded-2xl border border-[var(--border)] bg-[var(--paper)] p-3">
    <input type="hidden" name="action" value="execute"/>
    <input type="hidden" name="request_id" value={requestId}/>
    <input type="hidden" name="item_ids" value={items.map((x) => x.id).join(",")}/>
    <div className="text-sm font-extrabold">{editing ? "Sửa theo số thực nhận" : "Kiểm chai rồi xác nhận"}</div>
    <p className="mb-0 mt-1 text-xs text-[var(--muted-foreground)]">{editing ? "Chỉ sửa dòng khác với phiếu." : "Số lượng và tình trạng chai do nhóm khai khi tạo phiếu."}</p>
    <div className={editing ? "mt-3 grid gap-2" : "contents"}>
      {items.map((item) => editing
        ? <div key={item.id} className="grid gap-2 rounded-xl bg-white p-3 md:grid-cols-[1.4fr_.8fr_.8fr] md:items-end">
          <div><div className="font-bold">{item.name}</div><div className="text-xs text-[var(--muted-foreground)]">Nhóm khai {item.requestedQty} {item.unit} · {bucketLabel(item.bucket)}</div></div>
          <label className="grid gap-1 text-xs font-bold">SL thực nhận<Input name={`actual_${item.id}`} type="number" inputMode="numeric" min="0" step="1" defaultValue={item.requestedQty} required className="min-h-11"/></label>
          <label className="grid gap-1 text-xs font-bold">Tình trạng<Select name={`bucket_${item.id}`} defaultValue={item.bucket} className="min-h-11"><option value="empty">Chai rỗng</option><option value="full">Chai đầy</option></Select></label>
        </div>
        : <div key={item.id} className="contents"><input type="hidden" name={`actual_${item.id}`} value={item.requestedQty}/><input type="hidden" name={`bucket_${item.id}`} value={item.bucket}/></div>)}
    </div>
    <div className="mt-3 flex flex-wrap gap-2">
      <Button type="submit" className="min-h-11"><CheckCircle2 size={18} aria-hidden="true"/>Xác nhận đã nhận chai</Button>
      <Button type="button" variant="ghost" className="min-h-11" onClick={() => setEditing((value) => !value)}>{editing ? "Bỏ sửa" : <><PencilLine size={16} aria-hidden="true"/>Thực nhận khác phiếu</>}</Button>
    </div>
  </form>;
}
