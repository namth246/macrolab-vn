import { describe, expect, it } from 'vitest';
import {
  createBlankThesis,
  createSampleThesis122026,
  DEFAULT_INDICATORS,
  DEFAULT_SECTORS,
  POLICY_REGIMES,
  TRANSMISSION_VARIABLES,
} from '../src/data/macroFrameworkData';
import {
  buildThesisMarkdown,
  getRedFlagIndicators,
  normalizePeriodString,
  suggestKeySynthesis,
  summarizeIndicatorsByAxis,
  upsertHistoryRecord,
  validateDevilsAdvocate,
} from '../src/engine/macroFrameworkEngine';

describe('4-Step Top-Down Macro-to-Sector Framework', () => {
  it('defines 12 indicators across 3 axes, 4 policy regimes, 6 transmission variables, and 7 default sectors', () => {
    expect(DEFAULT_INDICATORS).toHaveLength(12);
    expect(DEFAULT_INDICATORS.filter((i) => i.axis === 'external')).toHaveLength(4);
    expect(DEFAULT_INDICATORS.filter((i) => i.axis === 'monetary')).toHaveLength(4);
    expect(DEFAULT_INDICATORS.filter((i) => i.axis === 'real')).toHaveLength(4);
    expect(POLICY_REGIMES).toHaveLength(4);
    expect(TRANSMISSION_VARIABLES).toHaveLength(6);
    expect(DEFAULT_SECTORS).toHaveLength(7);
  });

  it('loads complete sample case T12/2026 with Red Flags, Regime 2, and full Devil’s Advocate', () => {
    const sample = createSampleThesis122026();
    expect(sample.period).toBe('12/2026');
    expect(sample.policyRegime).toBe('narrow_balance_fiscal');

    const redFlags = getRedFlagIndicators(sample);
    expect(redFlags.length).toBeGreaterThanOrEqual(4);

    const axisSummary = summarizeIndicatorsByAxis(sample);
    const realAxis = axisSummary.find((a) => a.axis === 'real')!;
    expect(realAxis.positive).toBe(4);
    expect(realAxis.redFlag).toBe(0);

    const advocate = validateDevilsAdvocate(sample);
    expect(advocate.isComplete).toBe(true);
    expect(advocate.completedCount).toBe(3);
  });

  it('enforces mandatory 3-question Devil’s Advocate check on blank thesis', () => {
    const blank = createBlankThesis('01/2027');
    const initialCheck = validateDevilsAdvocate(blank);
    expect(initialCheck.isComplete).toBe(false);
    expect(initialCheck.completedCount).toBe(0);
    expect(initialCheck.missingLabels).toHaveLength(3);

    blank.devilsAdvocate.pricedInCheck = 'Chưa phản ánh hết vào giá';
    blank.devilsAdvocate.sellVsBuyGap = 'CTCK lạc quan, quỹ ngoại thận trọng';
    const partialCheck = validateDevilsAdvocate(blank);
    expect(partialCheck.isComplete).toBe(false);
    expect(partialCheck.completedCount).toBe(2);

    blank.devilsAdvocate.invalidationTrigger = 'US10Y vượt 5,1%';
    expect(validateDevilsAdvocate(blank).isComplete).toBe(true);
  });

  it('auto-synthesizes key driver and key bottleneck from indicator statuses', () => {
    const sample = createSampleThesis122026();
    const synthesis = suggestKeySynthesis(sample);
    expect(synthesis.keyDriver).toContain('Giải ngân Đầu tư công');
    expect(synthesis.keyBottleneck).toContain('Chỉ số DXY');
    expect(synthesis.keyBottleneck).toContain('Tỷ giá USD/VND');
  });

  it('normalizes MM/YYYY period and upserts/sorts history descending by period', () => {
    expect(normalizePeriodString('3/2026')).toBe('03/2026');
    expect(normalizePeriodString('12-2026')).toBe('12/2026');

    const dec2026 = createSampleThesis122026();
    const mar2027 = createBlankThesis('3/2027');
    const sep2026 = createBlankThesis('09/2026');

    let history = upsertHistoryRecord([], dec2026);
    history = upsertHistoryRecord(history, sep2026);
    history = upsertHistoryRecord(history, mar2027);

    expect(history.map((h) => h.period)).toEqual(['03/2027', '12/2026', '09/2026']);

    // Updating an existing period replaces instead of duplicating
    const updatedDec = { ...dec2026, keyDriver: 'Cập nhật mới' };
    history = upsertHistoryRecord(history, updatedDec);
    expect(history).toHaveLength(3);
    expect(history.find((h) => h.period === '12/2026')?.keyDriver).toBe(
      'Cập nhật mới'
    );
  });

  it('generates structured 5-section 1-Page Macro Thesis Markdown', () => {
    const sample = createSampleThesis122026();
    const md = buildThesisMarkdown(sample);

    expect(md).toContain('# PHIẾU LUẬN ĐIỂM VĨ MÔ 1 TRANG — KỲ 12/2026');
    expect(md).toContain('## 1. Điểm nghẽn & Động lực chính');
    expect(md).toContain('## 2. Chế độ Chính sách & Phản ứng dự kiến');
    expect(md).toContain('## 3. Điểm bất đồng Sell-side vs. Buy-side & Tự phản biện');
    expect(md).toContain('## 4. Bảng phân bổ 3 Giỏ Ngành & Tiêu chí lọc');
    expect(md).toContain('## 5. Kịch bản Cơ sở vs. Kịch bản Rủi ro & Invalidation Trigger');
    expect(md).toContain('[RED FLAG]');
    expect(md).toContain('Giỏ 1: Ưu tiên (Tăng tỷ trọng)');
  });
});
