import { motion } from "framer-motion";

interface GradeInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  placeholder: string;
}

export const GradeInput = ({ id, label, value, onChange, onBlur, placeholder }: GradeInputProps) => {
  return (
    <motion.div
      className="space-y-2"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <label htmlFor={id} className="block font-medium text-card-foreground">
        {label}
      </label>
      <input
        type="text"
        inputMode="decimal"
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        className="w-full px-5 py-4 border-2 border-border rounded-2xl text-lg font-mono bg-card text-card-foreground placeholder:text-muted-foreground/50 transition-all duration-300 focus:outline-none focus:border-primary focus:shadow-[0_0_0_4px_hsl(var(--primary)/0.1)] focus:-translate-y-0.5"
      />
    </motion.div>
  );
};
