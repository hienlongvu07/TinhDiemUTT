import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GradeInput } from "./GradeInput";
import { FormulaSelector } from "./FormulaSelector";
import { GradeResult } from "./GradeResult";
import { Suggestion } from "./Suggestion";

type FormulaType = "10-30-60" | "20-30-50" | "10-20-70";

interface GradeConfig {
  [key: string]: { threshold: number; name: string; colorClass: string };
}

const GRADE_CONFIG: GradeConfig = {
  A: { threshold: 8.5, name: "Xuất Sắc", colorClass: "grade-a" },
  "B+": { threshold: 8.0, name: "Giỏi", colorClass: "grade-bplus" },
  B: { threshold: 7.0, name: "Giỏi", colorClass: "grade-b" },
  "C+": { threshold: 6.5, name: "Khá", colorClass: "grade-cplus" },
  C: { threshold: 5.5, name: "Khá", colorClass: "grade-c" },
  "D+": { threshold: 5.0, name: "Trung Bình", colorClass: "grade-dplus" },
  D: { threshold: 4.0, name: "Trung Bình", colorClass: "grade-d" },
  F: { threshold: 0, name: "Yếu", colorClass: "grade-f" },
};

const FORMULA_WEIGHTS: Record<FormulaType, { cc: number; gk: number; ck: number }> = {
  "10-30-60": { cc: 0.1, gk: 0.3, ck: 0.6 },
  "20-30-50": { cc: 0.2, gk: 0.3, ck: 0.5 },
  "10-20-70": { cc: 0.1, gk: 0.2, ck: 0.7 },
};

const parseInput = (value: string): number | null => {
  if (!value || value.trim() === "") return null;
  let num = parseFloat(value.replace(",", ".").replace(/[^\d.]/g, ""));
  if (isNaN(num)) return null;
  if (num >= 11 && num <= 100) {
    num = num / 10;
  }
  return Math.min(10, Math.max(0, num));
};

const formatNumber = (num: number): string => {
  return num === 10 ? "10" : num.toFixed(1);
};

const getGradeInfo = (score: number) => {
  if (score >= 8.5) return { letter: "A", ...GRADE_CONFIG["A"] };
  if (score >= 8.0) return { letter: "B+", ...GRADE_CONFIG["B+"] };
  if (score >= 7.0) return { letter: "B", ...GRADE_CONFIG["B"] };
  if (score >= 6.5) return { letter: "C+", ...GRADE_CONFIG["C+"] };
  if (score >= 5.5) return { letter: "C", ...GRADE_CONFIG["C"] };
  if (score >= 5.0) return { letter: "D+", ...GRADE_CONFIG["D+"] };
  if (score >= 4.0) return { letter: "D", ...GRADE_CONFIG["D"] };
  return { letter: "F", ...GRADE_CONFIG["F"] };
};

export const GradeCalculator = () => {
  const [cc, setCc] = useState("");
  const [gk, setGk] = useState("");
  const [ck, setCk] = useState("");
  const [target, setTarget] = useState("");
  const [formula, setFormula] = useState<FormulaType>("20-30-50");
  const [result, setResult] = useState<{
    score: number;
    gradeInfo: ReturnType<typeof getGradeInfo>;
    suggestion: string;
  } | null>(null);

  const handleBlur = (value: string, setter: (val: string) => void) => {
    const parsed = parseInput(value);
    if (parsed !== null) {
      setter(formatNumber(parsed));
    }
  };

  const handleInputChange = () => {
    setResult(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const ccValue = parseInput(cc);
    const gkValue = parseInput(gk);
    const ckValue = parseInput(ck);

    if (ccValue === null && gkValue === null && ckValue === null) {
      alert("Vui lòng nhập ít nhất một điểm!");
      return;
    }

    const weights = FORMULA_WEIGHTS[formula];

    let currentScore = 0;
    if (ccValue !== null) currentScore += ccValue * weights.cc;
    if (gkValue !== null) currentScore += gkValue * weights.gk;
    if (ckValue !== null) currentScore += ckValue * weights.ck;

    // Làm tròn đến 1 chữ số thập phân (0.05 → 0.1, 0.15 → 0.2, ...)
    currentScore = Math.round(currentScore * 10) / 10;

    const gradeInfo = getGradeInfo(currentScore);

    let suggestion = "";

    if (ccValue !== null && gkValue !== null && ckValue !== null) {
      if (target) {
        const targetThreshold = GRADE_CONFIG[target].threshold;
        const targetName = GRADE_CONFIG[target].name;
        if (currentScore >= targetThreshold) {
          suggestion = `Xuất sắc! Bạn đã đạt mục tiêu <strong>${targetName} (${target})</strong>! 🏆`;
        } else {
          const diff = targetThreshold - currentScore;
          suggestion = `Bạn còn thiếu <strong>${formatNumber(diff)}</strong> điểm để đạt <strong>${targetName} (${target})</strong>. Cố gắng ở các môn tiếp theo! 💪`;
        }
      } else {
        if (currentScore >= 8.5) {
          suggestion = `Xuất sắc! Điểm của bạn rất tốt! 🌟`;
        } else if (currentScore >= 7.0) {
          suggestion = `Tốt lắm! Cố gắng thêm để đạt A nhé! 📚`;
        } else {
          suggestion = `Hãy tiếp tục cố gắng! 💪`;
        }
      }
    } else {
      let missing = "";
      let weight = 0;
      if (ccValue === null) {
        missing = "CC";
        weight = weights.cc;
      } else if (gkValue === null) {
        missing = "GK";
        weight = weights.gk;
      } else if (ckValue === null) {
        missing = "CK";
        weight = weights.ck;
      }

      if (target) {
        const targetThreshold = GRADE_CONFIG[target].threshold;
        const targetName = GRADE_CONFIG[target].name;
        const needed = (targetThreshold - currentScore) / weight;

        if (needed > 10) {
          suggestion = `Để đạt <strong>${targetName} (${target})</strong>, cần <strong>${formatNumber(needed)}</strong> điểm ${missing} (không khả thi). Đặt mục tiêu khác! 💪`;
        } else if (needed <= 0) {
          suggestion = `Tuyệt! Bạn đã vượt mục tiêu! 🌟`;
        } else {
          suggestion = `Để đạt <strong>${targetName} (${target})</strong>, cần <strong>${formatNumber(needed)}</strong> điểm ${missing}. Cố lên! 🎯`;
        }
      } else {
        suggestion = `Điểm hiện tại: <strong>${formatNumber(currentScore)}</strong>. Chọn mục tiêu để xem điểm ${missing} cần đạt! 🎯`;
      }
    }

    setResult({ score: currentScore, gradeInfo, suggestion });
  };

  const weights = FORMULA_WEIGHTS[formula];
  const formulaText = `Điểm TB = CC × ${weights.cc} + GK × ${weights.gk} + CK × ${weights.ck}`;

  return (
    <div className="grid lg:grid-cols-2 gap-10 items-start">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <FormulaSelector formula={formula} setFormula={setFormula} onChange={handleInputChange} />

          <GradeInput
            id="cc"
            label="Điểm Chuyên Cần (CC)"
            value={cc}
            onChange={(val) => {
              setCc(val);
              handleInputChange();
            }}
            onBlur={() => handleBlur(cc, setCc)}
            placeholder="Ví dụ: 8.5 hoặc 85 (có thể bỏ trống)"
          />

          <GradeInput
            id="gk"
            label="Điểm Giữa Kỳ (GK)"
            value={gk}
            onChange={(val) => {
              setGk(val);
              handleInputChange();
            }}
            onBlur={() => handleBlur(gk, setGk)}
            placeholder="Ví dụ: 7.0 hoặc 70 (có thể bỏ trống)"
          />

          <GradeInput
            id="ck"
            label="Điểm Cuối Kỳ (CK)"
            value={ck}
            onChange={(val) => {
              setCk(val);
              handleInputChange();
            }}
            onBlur={() => handleBlur(ck, setCk)}
            placeholder="Ví dụ: 9.0 hoặc 90 (có thể bỏ trống)"
          />

          <div className="space-y-2">
            <label htmlFor="target" className="block font-medium text-card-foreground">
              Mục Tiêu
            </label>
            <select
              id="target"
              value={target}
              onChange={(e) => {
                setTarget(e.target.value);
                handleInputChange();
              }}
              className="w-full px-5 py-4 border-2 border-border rounded-2xl text-lg font-mono bg-card text-card-foreground transition-all duration-300 focus:outline-none focus:border-primary focus:shadow-[0_0_0_4px_hsl(var(--primary)/0.1)] focus:-translate-y-0.5 appearance-none cursor-pointer bg-no-repeat bg-[length:20px] bg-[right_15px_center]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23667eea' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
              }}
            >
              <option value="">Chọn loại điểm mục tiêu (không bắt buộc)</option>
              <option value="A">A - Xuất Sắc (8.5 - 10)</option>
              <option value="B+">B+ - Giỏi (8.0 - 8.4)</option>
              <option value="B">B - Giỏi (7.0 - 7.9)</option>
              <option value="C+">C+ - Khá (6.5 - 6.9)</option>
              <option value="C">C - Khá (5.5 - 6.4)</option>
              <option value="D+">D+ - Trung Bình (5.0 - 5.4)</option>
              <option value="D">D - Trung Bình (4.0 - 4.9)</option>
            </select>
          </div>

          <motion.button
            type="submit"
            className="w-full py-5 gradient-bg text-primary-foreground border-none rounded-2xl text-lg font-semibold cursor-pointer relative overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_25px_hsl(var(--primary)/0.3)] active:translate-y-0"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10">Tính Điểm</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.5 }}
            />
          </motion.button>
        </form>

        <motion.div
          className="mt-6 p-5 bg-muted/30 rounded-2xl border-l-4 border-primary"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="text-sm text-muted-foreground mb-2 font-medium">Công thức tính:</div>
          <div className="font-mono text-sm text-card-foreground">{formulaText}</div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="lg:sticky lg:top-5 space-y-6"
      >
        <AnimatePresence mode="wait">
          <GradeResult result={result} />
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <Suggestion suggestion={result?.suggestion || null} />
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
