import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
  reverse?: boolean;
}

const ServiceCard = ({
  title,
  description,
  image,
  link,
  reverse = false,
}: ServiceCardProps) => {
  return (
    <div
      className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center py-20 lg:py-32 ${
        reverse ? "lg:grid-flow-dense" : ""
      }`}
    >
      {/* Content */}
      <AnimatedSection delay={0.1} className={`${reverse ? "lg:col-start-2" : ""}`}>
        <h2 className="text-3xl lg:text-display-sm font-semibold tracking-tight mb-8 leading-tight">
          {title}
        </h2>
        <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
          {description}
        </p>
        <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.3 }}>
          <Link
            to={link}
            className="inline-flex items-center gap-3 text-foreground font-semibold text-lg hover:gap-4 transition-all group"
          >
            Learn more 
            <motion.div
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </motion.div>
          </Link>
        </motion.div>
      </AnimatedSection>

      {/* Image */}
      <AnimatedSection
        delay={0.2}
        className={`${reverse ? "lg:col-start-1 lg:row-start-1" : ""}`}
      >
        <motion.div 
          whileHover={{ scale: 1.02, y: -8 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative rounded-3xl overflow-hidden spotlight"
          style={{ boxShadow: "0 24px 48px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.05)" }}
        >
          <img src={image} alt={title} className="w-full h-auto" />
          
          {/* Premium reflection effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-40 pointer-events-none" />
        </motion.div>
      </AnimatedSection>
    </div>
  );
};

export default ServiceCard;
