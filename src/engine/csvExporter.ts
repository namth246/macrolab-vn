import { CHECKLIST_ITEMS } from '../data/checklistAtoZ';
import type { LogbookEntry, WorkbenchDraft } from '../types/macro';

export const LOGBOOK_CSV_HEADERS = [
  'Ngày',
  'Loại đầu vào',
  'Sự kiện / Số liệu / Chính sách',
  'Tác động chính (AD / AS / LRAS)',
  'Mùa kinh tế hiện tại',
  'Hướng chính sách (Tiền tệ / Tài khóa)',
  'Nhóm ngành hưởng lợi',
  'Nhóm ngành rủi ro',
  'Khuyến nghị danh mục & Margin',
  'Trạng thái gửi KH',
] as const;

export function escapeCsvCell(value: string): string {
  const clean = value.replace(/\r?\n/g, ' / ');
  if (/[",]/.test(clean)) {
    return `"${clean.replace(/"/g, '""')}"`;
  }
  return clean;
}

export function exportLogbookToCsv(entries: LogbookEntry[]): string {
  const headerLine = LOGBOOK_CSV_HEADERS.map(escapeCsvCell).join(',');
  const rows = entries.map((entry) =>
    [
      entry.date,
      entry.inputType,
      entry.eventTitle,
      entry.macroImpact,
      entry.seasonLabel,
      entry.policyDirection,
      entry.beneficiarySectors,
      entry.riskSectors,
      entry.portfolioAndMargin,
      entry.clientStatus,
    ]
      .map(escapeCsvCell)
      .join(',')
  );
  // Prepend UTF-8 BOM so Excel and Google Sheets render Vietnamese characters cleanly
  return `\uFEFF${[headerLine, ...rows].join('\r\n')}`;
}

export function exportChecklistToCsv(draft: WorkbenchDraft): string {
  const headers = [
    'Mã',
    'Nhóm / Trụ cột',
    'Câu hỏi cần đặt ra',
    'Cách tìm câu trả lời & Ngưỡng chuẩn',
    'Trạng thái',
    'Đánh giá tín hiệu',
    'Số liệu / Ghi chú thực tế',
    'Hàm ý tư vấn chứng khoán',
  ];

  const signalLabel = (s: 'positive' | 'neutral' | 'negative') =>
    s === 'positive' ? 'Tích cực' : s === 'negative' ? 'Tiêu cực' : 'Trung tính';

  const rows = CHECKLIST_ITEMS.map((item) => {
    const ans = draft.answers[item.code] ?? {
      status: 'pending',
      signal: 'neutral',
      note: '',
    };
    return [
      item.code,
      item.pillar,
      item.question,
      item.guidance,
      ans.status === 'done' ? 'Đã hoàn thành' : 'Chưa kiểm tra',
      signalLabel(ans.signal),
      ans.note,
      item.advisoryImplication,
    ]
      .map(escapeCsvCell)
      .join(',');
  });

  return `\uFEFF${[headers.map(escapeCsvCell).join(','), ...rows].join('\r\n')}`;
}

export function triggerFileDownload(
  content: string,
  filename: string,
  mimeType = 'text/csv;charset=utf-8;'
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
