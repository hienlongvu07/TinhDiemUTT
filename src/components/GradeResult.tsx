import { motion } from "framer-motion";

interface GradeInfo {
  letter: string;
  name: string;
  colorClass: string;
}

interface GradeResultProps {
  result: {
    score: number;
    gradeInfo: GradeInfo;
  } | null;
}

const gradeColorMap: Record<string, { bg: string; text: string }> = {
  "grade-a": { bg: "bg-grade-a-bg", text: "text-grade-a" },
  "grade-bplus": { bg: "bg-grade-bplus-bg", text: "text-grade-bplus" },
  "grade-b": { bg: "bg-grade-b-bg", text: "text-grade-b" },
  "grade-cplus": { bg: "bg-grade-cplus-bg", text: "text-grade-cplus" },
  "grade-c": { bg: "bg-grade-c-bg", text: "text-grade-c" },
  "grade-dplus": { bg: "bg-grade-dplus-bg", text: "text-grade-dplus" },
  "grade-d": { bg: "bg-grade-d-bg", text: "text-grade-d" },
  "grade-f": { bg: "bg-grade-f-bg", text: "text-grade-f" },
};

const formatNumber = (num: number): string => {
  return num === 10 ? "10" : num.toFixed(1);
};

export const GradeResult = ({ result }: GradeResultProps) => {
  const colors = result ? gradeColorMap[result.gradeInfo.colorClass] : null;

  return (
    <motion.div
      className={`p-8 gradient-result rounded-3xl text-center transition-opacity duration-300 ${
        result ? "opacity-100" : "opacity-30"
      }`}
      initial={result ? { opacity: 0, scale: 0.9 } : false}
      animate={result ? { opacity: 1, scale: 1 } : { opacity: 0.3 }}
      transition={{ duration: 0.4 }}
    >
      <div className="text-sm text-muted-foreground mb-3 font-medium uppercase tracking-wider">
        Điểm Tổng Kết
      </div>
      <div className="text-5xl md:text-6xl font-bold font-mono gradient-text mb-4">
        {result ? formatNumber(result.score) : "--"}
      </div>
      {result ? (
        <motion.div
          className={`inline-block px-5 py-2 rounded-full text-lg font-semibold ${colors?.bg} ${colors?.text}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {result.gradeInfo.name} ({result.gradeInfo.letter})
        </motion.div>
      ) : (
        <div className="text-muted-foreground text-sm py-4">
          Nhập điểm và nhấn "Tính Điểm"
        </div>
      )}
    </motion.div>
  );
};
