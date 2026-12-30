export interface RealRateResult {
  realRate: number;
  purchasingPowerStatus: 'positive' | 'zero' | 'negative';
  verdict: string;
}

export function calcRealInterestRate(
  nominalRatePercent: number,
  inflationPercent: number
): RealRateResult {
  const realRate = Number((nominalRatePercent - inflationPercent).toFixed(2));
  if (realRate > 0) {
    return {
      realRate,
      purchasingPowerStatus: 'positive',
      verdict: `Lãi suất thực dương (+${realRate}%/năm): sức mua tiền gửi tăng nhẹ, áp lực tìm kênh trú ẩn thấp hơn.`,
    };
  }
  if (realRate < 0) {
    return {
      realRate,
      purchasingPowerStatus: 'negative',
      verdict: `Lãi suất thực âm (${realRate}%/năm): tiền gửi ngân hàng đang mất sức mua thực tế — đây là một trong 4 động lực đẩy dòng tiền tìm đến Vàng và tài sản thực.`,
    };
  }
  return {
    realRate: 0,
    purchasingPowerStatus: 'zero',
    verdict: 'Lãi suất thực bằng 0%: tiền gửi vừa đủ bù lạm phát, sức mua đi ngang.',
  };
}

export interface MultiplierRound {
  round: number;
  depositReceived: number;
  reserveHeld: number;
  newLoanIssued: number;
  cumulativeNewCredit: number;
}

export interface MoneyMultiplierResult {
  theoreticalMultiplier: number;
  theoreticalMaxDeposits: number;
  roundsDetail: MultiplierRound[];
  totalNewCreditAfterRounds: number;
}

export function calcMoneyMultiplier(
  initialDepositMillion: number,
  reserveRatioPercent: number,
  rounds = 5
): MoneyMultiplierResult {
  const safeRatio = Math.max(0.5, Math.min(100, reserveRatioPercent));
  const r = safeRatio / 100;
  const safeRounds = Math.max(1, Math.min(15, Math.floor(rounds)));

  const roundsDetail: MultiplierRound[] = [];
  let currentDeposit = Math.max(0, initialDepositMillion);
  let cumulativeNewCredit = 0;

  for (let i = 1; i <= safeRounds; i += 1) {
    const reserveHeld = Number((currentDeposit * r).toFixed(2));
    const newLoanIssued = Number((currentDeposit - reserveHeld).toFixed(2));
    cumulativeNewCredit = Number((cumulativeNewCredit + newLoanIssued).toFixed(2));
    roundsDetail.push({
      round: i,
      depositReceived: Number(currentDeposit.toFixed(2)),
      reserveHeld,
      newLoanIssued,
      cumulativeNewCredit,
    });
    currentDeposit = newLoanIssued;
  }

  const theoreticalMultiplier = Number((1 / r).toFixed(2));
  const theoreticalMaxDeposits = Number(
    (initialDepositMillion * theoreticalMultiplier).toFixed(2)
  );

  return {
    theoreticalMultiplier,
    theoreticalMaxDeposits,
    roundsDetail,
    totalNewCreditAfterRounds: cumulativeNewCredit,
  };
}

export interface DebtSustainabilityResult {
  realRate: number;
  simpleRateGap: number; // r - g - p (Doc 2 simplified form)
  annualDebtRatioChange: number; // ((r - g)/100) * d - p (Doc 1 full form)
  isSustainable: boolean;
  verdict: string;
}

export function calcDebtSustainability(
  nominalBondRatePercent: number,
  inflationPercent: number,
  realGdpGrowthPercent: number,
  debtToGdpPercent: number,
  primaryBalancePercent: number
): DebtSustainabilityResult {
  const realRate = Number((nominalBondRatePercent - inflationPercent).toFixed(2));
  const simpleRateGap = Number(
    (realRate - realGdpGrowthPercent - primaryBalancePercent).toFixed(2)
  );
  const annualDebtRatioChange = Number(
    (
      ((realRate - realGdpGrowthPercent) / 100) * debtToGdpPercent -
      primaryBalancePercent
    ).toFixed(2)
  );

  const isSustainable = annualDebtRatioChange <= 0;
  let verdict = '';
  if (realGdpGrowthPercent > realRate && isSustainable) {
    verdict = `Bền vững (g = ${realGdpGrowthPercent}% > r = ${realRate}%): nền kinh tế tạo của cải nhanh hơn lãi vay thực, tỷ lệ Nợ công/GDP có xu hướng giảm khoảng ${Math.abs(annualDebtRatioChange)} điểm %/năm.`;
  } else if (isSustainable) {
    verdict = `Kiểm soát được nhờ thặng dư ngân sách sơ cấp (p = +${primaryBalancePercent}%): tỷ lệ Nợ công/GDP thay đổi ${annualDebtRatioChange} điểm %/năm.`;
  } else {
    verdict = `Cảnh báo áp lực nợ công: tỷ lệ Nợ công/GDP có xu hướng tăng thêm +${annualDebtRatioChange} điểm %/năm — cần lưu ý rủi ro chi phí lãi vay và chen lấn khu vực tư nhân.`;
  }

  return {
    realRate,
    simpleRateGap,
    annualDebtRatioChange,
    isSustainable,
    verdict,
  };
}

export interface BondAuditScores {
  issuerReputation: number; // 1-5
  collateralCashflow: number; // 1-5
  fundPurpose: number; // 1-5
  tenorAndRate: number; // 1-5
  liquidity: number; // 1-5
}

export interface BondAuditResult {
  totalScore: number;
  maxScore: number;
  level: 'safe' | 'caution' | 'high-risk';
  verdict: string;
  weakCriteria: string[];
}

export function evaluateBondChecklist(scores: BondAuditScores): BondAuditResult {
  const entries: [string, number][] = [
    ['Uy tín & sức khỏe chủ thể phát hành', scores.issuerReputation],
    ['Tài sản đảm bảo & dòng tiền trả nợ', scores.collateralCashflow],
    ['Mục đích sử dụng vốn minh bạch', scores.fundPurpose],
    ['Kỳ hạn & lãi suất phù hợp kế hoạch tiền mặt', scores.tenorAndRate],
    ['Tính thanh khoản (chuyển nhượng trước hạn)', scores.liquidity],
  ];

  const totalScore = entries.reduce((acc, [, v]) => acc + v, 0);
  const weakCriteria = entries.filter(([, v]) => v <= 2).map(([label]) => label);

  if (totalScore >= 20 && weakCriteria.length === 0) {
    return {
      totalScore,
      maxScore: 25,
      level: 'safe',
      verdict:
        'Đạt chuẩn phòng thủ: trái phiếu vượt qua tốt cả 5 tiêu chí cốt lõi, phù hợp phân bổ cho lớp tài sản thu nhập cố định.',
      weakCriteria,
    };
  }
  if (totalScore >= 14 && weakCriteria.length <= 1) {
    return {
      totalScore,
      maxScore: 25,
      level: 'caution',
      verdict:
        'Cần rà soát kỹ thêm: chỉ nên phân bổ tỷ trọng nhỏ sau khi kiểm chứng kỹ các tiêu chí điểm thấp.',
      weakCriteria,
    };
  }
  return {
    totalScore,
    maxScore: 25,
    level: 'high-risk',
    verdict:
      'Rủi ro cao — không phù hợp mục tiêu phòng thủ: tránh chạy theo lãi suất coupon cao khi thiếu dòng tiền trả nợ hoặc tài sản đảm bảo.',
    weakCriteria,
  };
}

export interface MoneySupplyM2Result {
  mb: number;
  m2: number;
  multiplierK: number;
  isBankRunEmergency: boolean;
  verdict: string;
}

/**
 * Computes Monetary Base (MB = C + R) and Money Supply (M2 = C + D) per PDF Stage 3.
 * Supports simulating an emergency bank-run liquidity injection where MB rises to replace
 * drained reserves without expanding deposits (D), so M2 does not automatically spark inflation.
 */
export function calcMoneySupplyM2(
  cashOutsideC: number,
  reservesR: number,
  depositsD: number,
  bankRunInjection = 0
): MoneySupplyM2Result {
  const safeC = Math.max(0, cashOutsideC);
  const safeR = Math.max(0, reservesR);
  const safeD = Math.max(0, depositsD);
  const safeInj = Math.max(0, bankRunInjection);

  const mb = Number((safeC + safeR + safeInj).toFixed(2));
  const m2 = Number((safeC + safeD).toFixed(2));
  const multiplierK = mb > 0 ? Number((m2 / mb).toFixed(2)) : 0;
  const isBankRunEmergency = safeInj > 0;

  let verdict = '';
  if (isBankRunEmergency) {
    verdict = `Kịch bản cấp cứu thanh khoản (bank run): NHTW bơm thêm ${safeInj.toLocaleString('vi-VN')} tỷ vào MB (lên ${mb.toLocaleString('vi-VN')} tỷ) để bù dự trữ bị rút hụt, nhưng tiền gửi D và vòng quay tín dụng không tăng -> hệ số nhân k giảm còn ${multiplierK}x, M2 giữ ở ${m2.toLocaleString('vi-VN')} tỷ nên không tự động gây lạm phát.`;
  } else if (multiplierK >= 4.5) {
    verdict = `Hệ số nhân tiền k = ${multiplierK}x khá cao: vòng quay tín dụng qua hệ thống ngân hàng đang khuếch đại mạnh từ MB (${mb.toLocaleString('vi-VN')} tỷ) lên M2 (${m2.toLocaleString('vi-VN')} tỷ) — cần theo sát áp lực lạm phát và tín phiếu SBV-bill hút tiền về.`;
  } else {
    verdict = `Cung tiền M2 = ${m2.toLocaleString('vi-VN')} tỷ được khuếch đại ${multiplierK} lần từ tiền mạnh MB = ${mb.toLocaleString('vi-VN')} tỷ nhờ sự phối hợp của NHTW, NHTM và Người dân/DN.`;
  }

  return {
    mb,
    m2,
    multiplierK,
    isBankRunEmergency,
    verdict,
  };
}

export type YieldCurveShape = 'normal' | 'flat' | 'inverted';

export interface YieldCurvePoint {
  tenor: string;
  years: number;
  rate: number;
}

export interface YieldCurveResult {
  points: YieldCurvePoint[];
  shape: YieldCurveShape;
  spread10v1: number;
  label: string;
  signalNote: string;
  allocationAdvice: string;
}

/**
 * Computes Government Bond Yield Curve (1Y, 2Y, 4Y, 5Y, 10Y) from 4-year expected
 * short-term rates + optional per-step risk premium (PDF Stage 5 — Figure 2).
 */
export function calcYieldCurve(
  expectedShortRates: [number, number, number, number],
  riskPremiumStep = 0
): YieldCurveResult {
  const [r1, r2, r3, r4] = expectedShortRates;
  const rp = riskPremiumStep;

  const y1 = Number(r1.toFixed(2));
  const y2 = Number(((r1 + r2) / 2 + rp * 0.5).toFixed(2));
  const y4 = Number(((r1 + r2 + r3 + r4) / 4 + rp * 1.2).toFixed(2));
  const y5 = Number((((r1 + r2 + r3 + r4 + r4) / 5) + rp * 1.6).toFixed(2));
  const longAnchor = (r3 + r4) / 2;
  const y10 = Number((((y5 * 5 + longAnchor * 5) / 10) + rp * 2.5).toFixed(2));

  const points: YieldCurvePoint[] = [
    { tenor: '1 năm', years: 1, rate: y1 },
    { tenor: '2 năm', years: 2, rate: y2 },
    { tenor: '4 năm', years: 4, rate: y4 },
    { tenor: '5 năm', years: 5, rate: y5 },
    { tenor: '10 năm', years: 10, rate: y10 },
  ];

  const spread10v1 = Number((y10 - y1).toFixed(2));
  let shape: YieldCurveShape = 'normal';
  let label = 'Bình thường (Dốc lên — Kinh tế khỏe)';
  let signalNote =
    'Kỳ hạn càng dài lợi suất càng cao: người cho vay được bù đắp phần bù rủi ro thời gian, kỳ vọng tăng trưởng ổn định.';
  let allocationAdvice =
    'Mùa Xuân thuận lợi: có thể nắm tỷ trọng Cổ phiếu (tấn công) cao hơn, kết hợp Trái phiếu vừa phải và giữ kỷ luật phân bổ.';

  if (spread10v1 < -0.25) {
    shape = 'inverted';
    label = 'Đảo ngược (Inverted — Cảnh báo đỏ suy thoái)';
    signalNote =
      'Lợi suất kỳ hạn dài thấp hơn kỳ hạn ngắn: dòng tiền lớn kỳ vọng kinh tế suy yếu và NHTW sẽ sớm phải cắt giảm mạnh lãi suất.';
    allocationAdvice =
      'Bật chế độ phòng thủ: hạ margin, giảm cổ phiếu chu kỳ nhạy lãi suất, tăng tỷ trọng Trái phiếu chính phủ kỳ hạn dài (hưởng lợi khi lãi suất hạ) và một phần Vàng trú ẩn.';
  } else if (spread10v1 <= 0.35) {
    shape = 'flat';
    label = 'Phẳng (Đi ngang — Chờ chuyển pha)';
    signalNote =
      'Tín hiệu bất thường đầu tiên: lợi suất ngắn hạn và dài hạn gần bằng nhau, thị trường nghi ngờ động lực tăng trưởng sắp tới.';
    allocationAdvice =
      'Giao thoa Hạ → Thu: bắt đầu hạ dần đòn bẩy margin, ưu tiên doanh nghiệp đầu ngành dòng tiền thật và nâng dần tỷ trọng tiền mặt / phòng thủ.';
  }

  return {
    points,
    shape,
    spread10v1,
    label,
    signalNote,
    allocationAdvice,
  };
}
