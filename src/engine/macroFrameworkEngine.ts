import {
  BUCKET_META,
  MACRO_AXES,
  POLICY_REGIMES,
  TRANSMISSION_VARIABLES,
} from '../data/macroFrameworkData';
import type {
  MacroAxisId,
  MacroThesisRecord,
  PolicyRegimeDef,
  SectorBucket,
} from '../types/macroFramework';

export interface AxisSignalSummary {
  axis: MacroAxisId;
  positive: number;
  neutral: number;
  redFlag: number;
  total: number;
}

export interface DevilsAdvocateValidation {
  completedCount: number;
  isComplete: boolean;
  missingLabels: string[];
}

export function getPolicyRegimeDef(id: MacroThesisRecord['policyRegime']): PolicyRegimeDef {
  return (
    POLICY_REGIMES.find((regime) => regime.id === id) ?? POLICY_REGIMES[1]
  );
}

export function summarizeIndicatorsByAxis(
  record: MacroThesisRecord
): AxisSignalSummary[] {
  return MACRO_AXES.map((axis) => {
    const items = record.indicators.filter((ind) => ind.axis === axis.id);
    return {
      axis: axis.id,
      positive: items.filter((i) => i.status === 'positive').length,
      neutral: items.filter((i) => i.status === 'neutral').length,
      redFlag: items.filter((i) => i.status === 'red_flag').length,
      total: items.length,
    };
  });
}

export function getRedFlagIndicators(record: MacroThesisRecord) {
  return record.indicators.filter((ind) => ind.status === 'red_flag');
}

export function getPositiveIndicators(record: MacroThesisRecord) {
  return record.indicators.filter((ind) => ind.status === 'positive');
}

export function suggestKeySynthesis(record: MacroThesisRecord): {
  keyDriver: string;
  keyBottleneck: string;
} {
  const positives = getPositiveIndicators(record);
  const redFlags = getRedFlagIndicators(record);

  const keyDriver =
    positives.length > 0
      ? positives
          .map((item) =>
            item.value.trim() ? `${item.name} (${item.value.trim()})` : item.name
          )
          .join('; ')
      : 'Chưa có chỉ báo trạng thái Tích cực — cần rà soát lại Trục 3 (Kinh tế thực).';

  const keyBottleneck =
    redFlags.length > 0
      ? redFlags
          .map((item) =>
            item.value.trim() ? `${item.name} (${item.value.trim()})` : item.name
          )
          .join('; ')
      : 'Chưa ghi nhận chỉ báo Red Flag nổi bật — duy trì theo dõi tỷ giá & lãi suất Mỹ.';

  return { keyDriver, keyBottleneck };
}

export function validateDevilsAdvocate(
  record: MacroThesisRecord
): DevilsAdvocateValidation {
  const missingLabels: string[] = [];
  if (!record.devilsAdvocate.pricedInCheck.trim()) {
    missingLabels.push('Câu 1: Kiểm tra Priced-in');
  }
  if (!record.devilsAdvocate.sellVsBuyGap.trim()) {
    missingLabels.push('Câu 2: Khoảng vênh Sell-side vs. Buy-side');
  }
  if (!record.devilsAdvocate.invalidationTrigger.trim()) {
    missingLabels.push('Câu 3: Mốc làm gãy luận điểm (Invalidation Trigger)');
  }
  const completedCount = 3 - missingLabels.length;
  return {
    completedCount,
    isComplete: missingLabels.length === 0,
    missingLabels,
  };
}

export function normalizePeriodString(raw: string): string {
  const trimmed = raw.trim();
  const match = trimmed.match(/^(\d{1,2})\s*[-/]\s*(\d{4})$/);
  if (!match) return trimmed;
  const month = Math.min(12, Math.max(1, Number(match[1])));
  return `${String(month).padStart(2, '0')}/${match[2]}`;
}

export function parsePeriodSortValue(period: string): number {
  const match = period.trim().match(/^(\d{1,2})\/(\d{4})$/);
  if (!match) return 0;
  return Number(match[2]) * 100 + Number(match[1]);
}

export function upsertHistoryRecord(
  history: MacroThesisRecord[],
  record: MacroThesisRecord
): MacroThesisRecord[] {
  const normalizedPeriod = normalizePeriodString(record.period) || record.period;
  const stamped: MacroThesisRecord = {
    ...record,
    period: normalizedPeriod,
    updatedAt: new Date().toISOString(),
  };
  const existingIdx = history.findIndex(
    (item) => item.period === normalizedPeriod || item.id === stamped.id
  );
  const next =
    existingIdx >= 0
      ? history.map((item, idx) => (idx === existingIdx ? stamped : item))
      : [stamped, ...history];

  return [...next].sort((a, b) => {
    const diff = parsePeriodSortValue(b.period) - parsePeriodSortValue(a.period);
    if (diff !== 0) return diff;
    return b.updatedAt.localeCompare(a.updatedAt);
  });
}

export function buildThesisMarkdown(record: MacroThesisRecord): string {
  const regime = getPolicyRegimeDef(record.policyRegime);
  const redFlags = getRedFlagIndicators(record);
  const activeTransmissions = TRANSMISSION_VARIABLES.filter((v) =>
    record.activeTransmissionIds.includes(v.id)
  );

  const buckets: SectorBucket[] = ['priority', 'selective', 'cautious'];
  const bucketLines = buckets
    .map((bucket) => {
      const meta = BUCKET_META[bucket];
      const list = record.sectors.filter((s) => s.bucket === bucket);
      const rows =
        list.length > 0
          ? list
              .map(
                (s) =>
                  `- **${s.name}**\n  - *Kênh hưởng lợi / áp lực:* ${
                    s.transmissionNote.trim() || 'Chưa ghi chú'
                  }\n  - *Tiêu chí lọc cổ phiếu:* ${
                    s.stockCriteria.trim() || 'Chưa ghi chú'
                  }`
              )
              .join('\n')
          : '- *(Chưa phân bổ ngành)*';
      return `### ${meta.title}\n${rows}`;
    })
    .join('\n\n');

  const redFlagText =
    redFlags.length > 0
      ? redFlags
          .map(
            (rf) =>
              `- **[RED FLAG] ${rf.name}:** ${rf.value || 'Chưa nhập số liệu'}${
                rf.expectationGap ? ` — *Độ lệch kỳ vọng:* ${rf.expectationGap}` : ''
              }`
          )
          .join('\n')
      : '- Chưa ghi nhận chỉ báo Red Flag.';

  const transmissionText =
    activeTransmissions.length > 0
      ? activeTransmissions
          .map((item) => {
            const customNote = record.transmissionNotes[item.id]?.trim();
            return `- **${item.name}** *(Kênh: ${item.channelSummary})*: Hưởng lợi: ${item.beneficiaries} | Áp lực: ${item.pressured}${
              customNote ? `\n  - *Ghi chú kỳ này:* ${customNote}` : ''
            }`;
          })
          .join('\n')
      : '- Chưa kích hoạt biến số truyền dẫn cụ thể.';

  const baseScenario =
    record.baseScenarioNote?.trim() ||
    `Duy trì ${regime.shortTitle}; ${regime.epsPeImpact}`;
  const riskScenario =
    record.riskScenarioNote?.trim() ||
    `Áp lực từ các điểm nghẽn (${
      record.keyBottleneck.trim() || 'tỷ giá / lãi suất'
    }) leo thang làm thu hẹp định giá P/E thị trường.`;

  return [
    `# PHIẾU LUẬN ĐIỂM VĨ MÔ 1 TRANG — KỲ ${record.period}`,
    `> Cập nhật: ${new Date(record.updatedAt).toLocaleString('vi-VN')} · Phương pháp Top-down Macro-to-Sector (4 Bước)`,
    '',
    '## 1. Điểm nghẽn & Động lực chính',
    `- **Động lực mạnh nhất:** ${record.keyDriver.trim() || 'Chưa chốt'}`,
    `- **Điểm nghẽn rủi ro lớn nhất:** ${record.keyBottleneck.trim() || 'Chưa chốt'}`,
    '',
    '**Cảnh báo Red Flag đang kích hoạt:**',
    redFlagText,
    '',
    '## 2. Chế độ Chính sách & Phản ứng dự kiến',
    `- **Chế độ điều hành:** ${regime.title}`,
    `- **Dấu hiệu nhận diện:** ${regime.signals}`,
    `- **Công cụ điều hành:** ${regime.tools}`,
    `- **Tác động EPS / P/E:** ${regime.epsPeImpact}`,
    `- **Dự báo hành động NHNN & Chính phủ (1–2 quý tới):** ${
      record.policyForecast.trim() || 'Chưa nhập dự báo'
    }`,
    '',
    '**Biến số Truyền dẫn đang hoạt động:**',
    transmissionText,
    '',
    '## 3. Điểm bất đồng Sell-side vs. Buy-side & Tự phản biện',
    `- **Kiểm tra Priced-in:** ${
      record.devilsAdvocate.pricedInCheck.trim() || 'Chưa điền'
    }`,
    `- **Khoảng vênh Sell-side vs. Buy-side & Quan điểm cá nhân:** ${
      record.devilsAdvocate.sellVsBuyGap.trim() || 'Chưa điền'
    }`,
    '',
    '## 4. Bảng phân bổ 3 Giỏ Ngành & Tiêu chí lọc',
    bucketLines,
    '',
    '## 5. Kịch bản Cơ sở vs. Kịch bản Rủi ro & Invalidation Trigger',
    `- **Kịch bản Cơ sở:** ${baseScenario}`,
    `- **Kịch bản Rủi ro:** ${riskScenario}`,
    `- **Mốc làm gãy luận điểm (Invalidation Trigger):** ${
      record.devilsAdvocate.invalidationTrigger.trim() || 'Chưa xác định'
    }`,
  ].join('\n');
}
