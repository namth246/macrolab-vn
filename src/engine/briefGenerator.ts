import type { EconomicSeason, WorkbenchDraft } from '../types/macro';
import {
  evaluateMonetarySignals,
  formatMacroImpact,
  SEASON_PROFILES,
  type ChecklistSummary,
} from './scoringEngine';

export function generateClientBrief(
  draft: WorkbenchDraft,
  summary: ChecklistSummary,
  season: EconomicSeason
): string {
  const profile = SEASON_PROFILES[season];
  const monetary = evaluateMonetarySignals(draft);
  const title =
    draft.eventTitle.trim() || 'Cập nhật Tín hiệu Vĩ mô & Chiến lược Danh mục';
  const impact = formatMacroImpact(draft);

  const bNotes = [draft.answers.B1?.note, draft.answers.B2?.note, draft.answers.B3?.note]
    .filter((n) => n && n.trim().length > 0)
    .join(' ');

  const cNotes = [draft.answers.C1?.note, draft.answers.C2?.note, draft.answers.C5?.note]
    .filter((n) => n && n.trim().length > 0)
    .join(' ');

  const dNotes = [draft.answers.D1?.note, draft.answers.D2?.note]
    .filter((n) => n && n.trim().length > 0)
    .join(' ');

  const beneficiaries =
    draft.beneficiarySectors.length > 0
      ? draft.beneficiarySectors.join(', ')
      : 'Đang rà soát nhóm ngành dẫn dắt theo pha chu kỳ';

  const risks =
    draft.riskSectors.length > 0
      ? draft.riskSectors.join(', ')
      : 'Hạn chế cổ phiếu đòn bẩy cao và thiếu quyền định giá (pricing power)';

  const lines = [
    `BẢN TIN NHẬN ĐỊNH VĨ MÔ & CHIẾN LƯỢC DANH MỤC (${draft.date})`,
    `Chủ đề: ${title} [${draft.inputType}]`,
    '',
    `1. Tóm tắt Tín hiệu & Phân loại`,
    `${draft.eventSummary.trim() || title} — Phân loại mô hình: ${impact}. (Checklist A–Z: ${summary.completedCount}/${summary.totalItems} mục đã kiểm tra, điểm cân bằng ròng: ${summary.netScore > 0 ? `+${summary.netScore}` : summary.netScore}).`,
    '',
    `2. Định vị Bối cảnh Vĩ mô`,
    `Trạng thái hiện tại: ${profile.label} (${profile.equilibriumNote}). ${bNotes || profile.summary}`,
    '',
    `3. Kịch bản Chính sách & Dòng tiền sắp tới`,
    `${draft.policyDirection.trim() || 'Theo dõi sát phản ứng của NHNN qua Hành lang lãi suất 6 công cụ và giải ngân tài khóa.'} ${monetary.briefParagraph} ${cNotes} ${dNotes}`.trim(),
    '',
    `4. Phân hóa Nhóm ngành (Hưởng lợi vs. Rủi ro)`,
    `- Nhóm ngành hưởng lợi / ưu tiên: ${beneficiaries}.`,
    `- Nhóm ngành thận trọng / cần tránh: ${risks}.`,
    '',
    `5. Hành động Khuyến nghị cho Danh mục`,
    `- Tư thế tổng thể: ${profile.posture}.`,
    `- Phân bổ tham khảo: ${draft.equityAllocation}% Cổ phiếu / ${draft.defensiveAllocation}% Phòng thủ (Tiền mặt, Trái phiếu, Vàng).`,
    `- Kỷ luật Margin & hành động: ${draft.marginGuidance.trim() || profile.defaultMarginRule}`,
    ...(monetary.alerts.length > 0
      ? [`- Lưu ý Tiền tệ & Trái phiếu: ${monetary.alerts[0]}`]
      : []),
  ];

  return lines.join('\n');
}
