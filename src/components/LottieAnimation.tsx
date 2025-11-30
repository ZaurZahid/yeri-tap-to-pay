import Lottie from "lottie-react";
import { motion } from "framer-motion";

interface LottieAnimationProps {
  animationData: any;
  className?: string;
  loop?: boolean;
}

const LottieAnimation = ({ 
  animationData, 
  className = "", 
  loop = true 
}: LottieAnimationProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      <Lottie 
        animationData={animationData} 
        loop={loop}
        style={{ width: "100%", height: "100%" }}
      />
    </motion.div>
  );
};

export default LottieAnimation;
