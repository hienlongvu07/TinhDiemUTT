import { motion } from "framer-motion";

type FormulaType = "10-30-60" | "20-30-50" | "10-20-70";

interface FormulaSelectorProps {
  formula: FormulaType;
  setFormula: (formula: FormulaType) => void;
  onChange: () => void;
}

const FORMULAS: { value: FormulaType; label: string; description: string }[] = [
  { value: "10-30-60", label: "10-30-60", description: "CC 10% + GK 30% + CK 60%" },
  { value: "20-30-50", label: "20-30-50", description: "CC 20% + GK 30% + CK 50%" },
  { value: "10-20-70", label: "10-20-70", description: "CC 10% + GK 20% + CK 70%" },
];

export const FormulaSelector = ({ formula, setFormula, onChange }: FormulaSelectorProps) => {
  return (
    <motion.div
      className="space-y-3"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <label className="block font-medium text-card-foreground">Công thức tính điểm</label>
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {FORMULAS.map((f) => (
          <motion.button
            key={f.value}
            type="button"
            onClick={() => {
              setFormula(f.value);
              onChange();
            }}
            className={`relative min-w-0 p-2 sm:p-4 rounded-2xl border-2 transition-all duration-300 cursor-pointer ${
              formula === f.value
                ? "border-primary bg-primary/10 shadow-[0_0_0_4px_hsl(var(--primary)/0.15)]"
                : "border-border bg-card hover:border-primary/50"
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div
              className={`font-mono text-xs sm:text-lg font-semibold ${
                formula === f.value ? "gradient-text" : "text-card-foreground"
              }`}
            >
              {f.label}
            </div>
            <div className="text-xs text-muted-foreground mt-1">{f.description}</div>
            {formula === f.value && (
              <motion.div
                className="absolute -top-1 -right-1 w-4 h-4 rounded-full gradient-bg flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 15 }}
              >
                <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};
