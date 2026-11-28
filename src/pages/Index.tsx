import { motion } from "framer-motion";
import { GradeCalculator } from "@/components/GradeCalculator";

const Index = () => {
  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-3 sm:p-5 relative overflow-hidden">
      {/* Floating background orbs */}
      <div className="absolute w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(255,255,255,0.1)_0%,transparent_70%)] rounded-full -top-[250px] -left-[250px] animate-float" />
      <div className="absolute w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(255,255,255,0.08)_0%,transparent_70%)] rounded-full -bottom-[200px] -right-[200px] animate-float-reverse" />

      <motion.div
        className="bg-card/95 backdrop-blur-xl rounded-3xl p-4 sm:p-8 md:p-12 max-w-[1100px] w-full shadow-[0_25px_50px_rgba(0,0,0,0.2)] relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-10">
          <motion.h1
            className="text-3xl md:text-4xl font-bold gradient-text mb-3 tracking-tight"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Tính Điểm Học Phần
          </motion.h1>
          <motion.p
            className="text-muted-foreground text-base"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Nhập điểm các thành phần để tính điểm tổng kết
          </motion.p>
        </div>

        <GradeCalculator />
      </motion.div>
    </div>
  );
};

export default Index;
