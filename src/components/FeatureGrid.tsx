import { Shield, TrendingUp, Plug, BarChart3, Globe, Headphones } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const features = [
  {
    icon: Shield,
    title: "Enterprise-grade security",
    description: "Bank-level encryption and compliance standards",
  },
  {
    icon: TrendingUp,
    title: "Scalable architecture",
    description: "Grows seamlessly with your business needs",
  },
  {
    icon: Plug,
    title: "Seamless integrations",
    description: "Connect with your existing systems effortlessly",
  },
  {
    icon: BarChart3,
    title: "Real-time insights",
    description: "Advanced analytics and reporting at your fingertips",
  },
  {
    icon: Globe,
    title: "Global compliance",
    description: "Meet regulatory requirements worldwide",
  },
  {
    icon: Headphones,
    title: "Dedicated support",
    description: "Expert assistance whenever you need it",
  },
];

const FeatureGrid = () => {
  return (
    <section className="py-24 lg:py-40 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection className="text-center mb-20">
          <h2 className="text-4xl lg:text-display-md font-semibold tracking-tight mb-8">
            Why Yeri?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Built for businesses that demand excellence
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
          {features.map((feature, index) => (
            <AnimatedSection key={feature.title} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -12, scale: 1.02 }}
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="p-8 lg:p-10 rounded-3xl bg-apple-light spotlight relative group"
                style={{ boxShadow: "0 4px 20px rgba(0, 0, 0, 0.04)" }}
              >
                <motion.div 
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
                  className="w-16 h-16 rounded-full bg-foreground text-background flex items-center justify-center mb-8"
                >
                  <feature.icon className="w-8 h-8" />
                </motion.div>
                <h3 className="text-2xl font-semibold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {feature.description}
                </p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;
