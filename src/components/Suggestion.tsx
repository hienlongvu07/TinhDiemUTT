import { motion } from "framer-motion";

interface SuggestionProps {
  suggestion: string | null;
}

export const Suggestion = ({ suggestion }: SuggestionProps) => {
  return (
    <motion.div
      className={`p-6 bg-card/70 rounded-2xl border-l-4 border-primary transition-opacity duration-300 ${
        suggestion ? "opacity-100" : "opacity-30"
      }`}
      initial={suggestion ? { opacity: 0, y: 20 } : false}
      animate={suggestion ? { opacity: 1, y: 0 } : { opacity: 0.3 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <div className="text-sm text-primary mb-3 font-semibold uppercase tracking-wide">
        💡 Đề xuất
      </div>
      {suggestion ? (
        <div
          className="text-card-foreground leading-relaxed [&_strong]:text-primary [&_strong]:font-semibold"
          dangerouslySetInnerHTML={{ __html: suggestion }}
        />
      ) : (
        <div className="text-muted-foreground text-sm">
          Kết quả sẽ hiển thị tại đây sau khi tính điểm
        </div>
      )}
    </motion.div>
  );
};
