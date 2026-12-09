import ExcelJS from "exceljs";
import { requireProfile } from "@/lib/auth/session";
import { canExportInternalReport } from "@/lib/auth/permissions";
import { sql } from "@/lib/db";
import { getDateRangeWindow } from "@/lib/services/costs";
import { statusLabel } from "@/lib/status-labels";
import { toDateKey } from "@/lib/utils";

const TYPE_LABEL: Record<string, string> = { exchange: "Đổi chai", borrow: "Mượn thêm", return: "Trả chai" };
const TYPES = ["exchange", "borrow", "return"] as const;
const QTY_KEYS = ["exchange_req", "exchange_act", "borrow_req", "borrow_act", "return_req", "return_act"] as const;

type SummaryRow = Record<(typeof QTY_KEYS)[number], number> & { group_name: string; product_name: string; unit: string; display_order: number };

function emptySummary(groupName: string, productName: string, unit: string, displayOrder: number): SummaryRow {
  return { group_name: groupName, product_name: productName, unit, display_order: displayOrder, exchange_req: 0, exchange_act: 0, borrow_req: 0, borrow_act: 0, return_req: 0, return_act: 0 };
}

function styleHeader(ws: ExcelJS.Worksheet, headerRow: number) {
  const row = ws.getRow(headerRow);
  row.height = 24;
  row.alignment = { vertical: "middle", wrapText: true };
  row.eachCell((cell) => { cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF004A8F" } }; cell.font = { bold: true, color: { argb: "FFFFFFFF" } }; });
  ws.views = [{ state: "frozen", ySplit: headerRow }];
  ws.autoFilter = { from: { row: headerRow, column: 1 }, to: { row: headerRow, column: ws.columnCount } };
}

function addTitle(ws: ExcelJS.Worksheet, title: string, period: string) {
  ws.addRow([title]).font = { bold: true, size: 13 };
  ws.addRow([`Khoảng ngày tạo phiếu: ${period}. YC = số yêu cầu; TT = số thực tế Thủ kho đã xử lý.`]).font = { italic: true, color: { argb: "FF667085" } };
  ws.addRow([]);
}

function setWidths(ws: ExcelJS.Worksheet, cols: Array<{ width: number }>) {
  cols.forEach((c, i) => { ws.getColumn(i + 1).width = c.width; });
}

const SUMMARY_HEADERS = ["Đổi · YC", "Đổi · TT", "Mượn · YC", "Mượn · TT", "Trả · YC", "Trả · TT"];

export async function GET(request: Request) {
  const profile = await requireProfile();
  if (!canExportInternalReport(profile)) return new Response("Forbidden", { status: 403 });
  const url = new URL(request.url);
  const window = getDateRangeWindow(url.searchParams.get("start"), url.searchParams.get("end"));

  const rows = await sql`
    SELECT ir.request_code,ir.request_type,ir.status,ir.note,
      (ir.requested_at AT TIME ZONE 'Asia/Ho_Chi_Minh')::date AS requested_date,
      g.name AS group_name,p.name AS product_name,p.unit,p.display_order,
      iri.requested_qty::float8 AS requested_qty,iri.actual_qty::float8 AS actual_qty
    FROM internal_requests ir
    JOIN internal_request_items iri ON iri.internal_request_id=ir.id
    JOIN work_groups g ON g.id=ir.group_id
    JOIN products p ON p.id=iri.product_id
    WHERE (ir.requested_at AT TIME ZONE 'Asia/Ho_Chi_Minh')::date>=${window.startDate}::date
      AND (ir.requested_at AT TIME ZONE 'Asia/Ho_Chi_Minh')::date<${window.dataEndExclusive}::date
    ORDER BY ir.requested_at,ir.request_code,p.display_order,p.name
  `;

  // Tổng hợp: bỏ phiếu đã hủy / từ chối.
  const byGroup = new Map<string, SummaryRow>();
  const byProduct = new Map<string, SummaryRow>();
  for (const r of rows as any[]) {
    if (["cancelled", "rejected"].includes(String(r.status))) continue;
    const type = String(r.request_type);
    if (!TYPES.includes(type as any)) continue;
    const req = Number(r.requested_qty || 0), act = Number(r.actual_qty || 0);
    const gKey = `${r.group_name}|${r.product_name}`;
    const g = byGroup.get(gKey) ?? emptySummary(String(r.group_name), String(r.product_name), String(r.unit), Number(r.display_order || 0));
    (g as any)[`${type}_req`] += req; (g as any)[`${type}_act`] += act;
    byGroup.set(gKey, g);
    const p = byProduct.get(String(r.product_name)) ?? emptySummary("", String(r.product_name), String(r.unit), Number(r.display_order || 0));
    (p as any)[`${type}_req`] += req; (p as any)[`${type}_act`] += act;
    byProduct.set(String(r.product_name), p);
  }
  const groupRows = Array.from(byGroup.values()).sort((a, b) => a.group_name.localeCompare(b.group_name, "vi") || a.display_order - b.display_order || a.product_name.localeCompare(b.product_name, "vi"));
  const productRows = Array.from(byProduct.values()).sort((a, b) => a.display_order - b.display_order || a.product_name.localeCompare(b.product_name, "vi"));

  const period = `${window.requestedStartDate.split("-").reverse().join("/")} → ${window.requestedEndDate.split("-").reverse().join("/")}`;
  const wb = new ExcelJS.Workbook();
  wb.creator = "Quản lý khí NMBP";

  // Sheet 1: Theo nhóm (có dòng tổng mỗi nhóm và tổng toàn xưởng).
  const ws1 = wb.addWorksheet("Theo nhóm");
  addTitle(ws1, "Đổi · Mượn · Trả theo nhóm", period);
  ws1.addRow(["Nhóm", "Loại khí", "ĐVT", ...SUMMARY_HEADERS]);
  styleHeader(ws1, 4);
  const grand = emptySummary("", "", "", 0);
  let current: SummaryRow | null = null;
  const flushGroup = () => {
    if (!current) return;
    const total = ws1.addRow([`Cộng ${current.group_name}`, "", "", ...QTY_KEYS.map((k) => current![k])]);
    total.font = { bold: true };
    total.eachCell((cell) => { cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFEAF2FB" } }; });
  };
  for (const row of groupRows) {
    if (!current || current.group_name !== row.group_name) { flushGroup(); current = emptySummary(row.group_name, "", "", 0); }
    ws1.addRow([row.group_name, row.product_name, row.unit, ...QTY_KEYS.map((k) => row[k])]);
    for (const k of QTY_KEYS) { current[k] += row[k]; grand[k] += row[k]; }
  }
  flushGroup();
  if (groupRows.length) {
    const g = ws1.addRow(["TỔNG TOÀN XƯỞNG", "", "", ...QTY_KEYS.map((k) => grand[k])]);
    g.font = { bold: true, color: { argb: "FFFFFFFF" } };
    g.eachCell((cell) => { cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF002B55" } }; });
  } else {
    ws1.addRow(["Không có phiếu trong khoảng ngày đã chọn."]);
  }
  setWidths(ws1, [{ width: 24 }, { width: 26 }, { width: 9 }, ...SUMMARY_HEADERS.map(() => ({ width: 12 }))]);

  // Sheet 2: Toàn xưởng theo loại khí.
  const ws2 = wb.addWorksheet("Toàn xưởng theo loại khí");
  addTitle(ws2, "Đổi · Mượn · Trả toàn xưởng theo loại khí", period);
  ws2.addRow(["Loại khí", "ĐVT", ...SUMMARY_HEADERS]);
  styleHeader(ws2, 4);
  for (const row of productRows) ws2.addRow([row.product_name, row.unit, ...QTY_KEYS.map((k) => row[k])]);
  setWidths(ws2, [{ width: 26 }, { width: 9 }, ...SUMMARY_HEADERS.map(() => ({ width: 12 }))]);

  // Sheet 3: Chi tiết phiếu (gồm cả phiếu đã hủy / từ chối).
  const ws3 = wb.addWorksheet("Chi tiết phiếu");
  addTitle(ws3, "Chi tiết phiếu Đổi · Mượn · Trả", period);
  ws3.addRow(["Ngày tạo", "Mã phiếu", "Loại phiếu", "Nhóm", "Loại khí", "ĐVT", "Yêu cầu", "Thực tế", "Trạng thái", "Ghi chú"]);
  styleHeader(ws3, 4);
  for (const r of rows as any[]) {
    ws3.addRow([
      toDateKey(r.requested_date).split("-").reverse().join("/"), r.request_code, TYPE_LABEL[String(r.request_type)] ?? r.request_type,
      r.group_name, r.product_name, r.unit, Number(r.requested_qty || 0), r.actual_qty == null ? null : Number(r.actual_qty),
      statusLabel(String(r.status)), r.note || "",
    ]);
  }
  setWidths(ws3, [{ width: 12 }, { width: 24 }, { width: 12 }, { width: 22 }, { width: 24 }, { width: 8 }, { width: 10 }, { width: 10 }, { width: 26 }, { width: 30 }]);

  const buffer = await wb.xlsx.writeBuffer();
  return new Response(Buffer.from(buffer), {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="Doi_Muon_Tra_${window.requestedStartDate}_den_${window.requestedEndDate}.xlsx"`,
      "Cache-Control": "no-store",
    },
  });
}
