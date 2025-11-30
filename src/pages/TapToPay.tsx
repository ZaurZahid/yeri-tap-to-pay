import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import {
  Smartphone,
  CreditCard,
  CheckCircle2,
  Shield,
  Zap,
  Store,
  Coffee,
  Truck,
  Scissors,
  BarChart3,
} from "lucide-react";
import heroVideo from "@/assets/card-to-phone.mp4";
import securityImage from "@/assets/tap-to-pay.jpg";

const TapToPay = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.05]);
  const imageRotate = useTransform(scrollYProgress, [0, 0.5], [0, 2]);

  const steps = [
    { icon: CreditCard, title: "Tap", description: "Customer taps their card or device" },
    { icon: Zap, title: "Process", description: "Payment processes instantly" },
    { icon: CheckCircle2, title: "Confirm", description: "Transaction confirmed on screen" },
    { icon: Smartphone, title: "Receipt", description: "Digital receipt sent immediately" },
  ];

  const requirements = [
    "iPhone XS or later",
    "Yeri Tap to Pay app",
    "Apple-enabled business account",
    "iOS 15.5 or later",
  ];

  const industries = [
    { icon: Store, title: "Retail", description: "In-store payments made simple" },
    { icon: Coffee, title: "Restaurants", description: "Table-side checkout" },
    { icon: Truck, title: "Delivery", description: "On-the-go payments" },
    { icon: Scissors, title: "Services", description: "Beauty, wellness, and more" },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section - Cinematic */}
      <section ref={heroRef} className="pt-32 pb-32 bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl lg:text-display-xl font-semibold tracking-tight mb-8 leading-[1.02]">
              Tap to Pay on iPhone
            </h1>
            <p className="text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Transform your iPhone into a powerful payment terminal. Accept contactless payments
              anywhere, anytime — no additional hardware required.
            </p>
          </motion.div>
          
          <motion.div 
            style={{ scale: imageScale, rotate: imageRotate }}
            className="max-w-5xl mx-auto rounded-3xl overflow-hidden spotlight relative"
          >
            <div style={{ boxShadow: "0 48px 96px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(0, 0, 0, 0.05)" }}>
              <video src={heroVideo} className="w-full h-auto" autoPlay loop muted></video>
              
              {/* Premium reflection */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-transparent opacity-50 pointer-events-none" />
            </div>
            
            {/* Ambient glow */}
            <motion.div 
              animate={{ 
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -inset-8 bg-primary/10 blur-3xl -z-10"
            />
          </motion.div>
        </div>
      </section>

      {/* What It Is */}
      <section className="py-24 lg:py-40 bg-apple-gray">
        <AnimatedSection className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-display-md font-semibold tracking-tight mb-10">
            What is Tap to Pay on iPhone?
          </h2>
          <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-4xl mx-auto">
            Tap to Pay on iPhone is a revolutionary payment solution that turns your iPhone into
            a complete point-of-sale system. Accept contactless credit and debit cards, Apple Pay,
            and other digital wallets with just a tap — no extra terminals, no complicated setup,
            no monthly hardware fees.
          </p>
        </AnimatedSection>
      </section>

      {/* How It Works */}
      <section className="py-24 lg:py-40 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection className="text-center mb-20">
            <h2 className="text-4xl lg:text-display-md font-semibold tracking-tight mb-8">
              How it works
            </h2>
            <p className="text-xl text-muted-foreground">
              Four simple steps to accept payments
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {steps.map((step, index) => (
              <AnimatedSection key={step.title} delay={index * 0.15}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="text-center"
                >
                  <motion.div 
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
                    className="w-20 h-20 mx-auto mb-8 rounded-full bg-foreground text-background flex items-center justify-center"
                  >
                    <step.icon className="w-10 h-10" />
                  </motion.div>
                  <h3 className="text-2xl font-semibold mb-4">{step.title}</h3>
                  <p className="text-muted-foreground text-lg">{step.description}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* What You Need */}
      <section className="py-20 lg:py-32 bg-apple-gray">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl lg:text-display-sm font-semibold tracking-tight mb-6">
              What you need
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to get started
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {requirements.map((req, index) => (
              <div
                key={req}
                className="flex items-center gap-4 p-6 bg-background rounded-xl animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                <span className="text-lg">{req}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-20 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl lg:text-display-sm font-semibold tracking-tight mb-6">
              Who it's for
            </h2>
            <p className="text-lg text-muted-foreground">
              Perfect for businesses of all sizes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {industries.map((industry, index) => (
              <div
                key={industry.title}
                className="p-6 rounded-xl bg-apple-gray hover:bg-muted transition-colors animate-slide-up hover-lift"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <industry.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">{industry.title}</h3>
                <p className="text-muted-foreground">{industry.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Revolutionary */}
      <section className="py-20 lg:py-32 bg-apple-gray">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl lg:text-display-sm font-semibold tracking-tight mb-6">
              Why it's revolutionary
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="space-y-8">
              <div className="animate-slide-up">
                <h3 className="text-2xl font-semibold mb-3">No hardware</h3>
                <p className="text-lg text-muted-foreground">
                  Say goodbye to bulky card readers and terminals. Your iPhone is all you need.
                </p>
              </div>
              <div className="animate-slide-up" style={{ animationDelay: "100ms" }}>
                <h3 className="text-2xl font-semibold mb-3">No cables</h3>
                <p className="text-lg text-muted-foreground">
                  Completely wireless and portable. Accept payments anywhere you go.
                </p>
              </div>
              <div className="animate-slide-up" style={{ animationDelay: "200ms" }}>
                <h3 className="text-2xl font-semibold mb-3">No terminals</h3>
                <p className="text-lg text-muted-foreground">
                  Eliminate the need for expensive POS hardware and monthly rental fees.
                </p>
              </div>
              <div className="animate-slide-up" style={{ animationDelay: "300ms" }}>
                <h3 className="text-2xl font-semibold mb-3">Just iPhone</h3>
                <p className="text-lg text-muted-foreground">
                  Leverage the device you already own to accept payments instantly.
                </p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-xl animate-fade-in">
              <img src={securityImage} alt="Security" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="py-20 lg:py-32 bg-background">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <Shield className="w-16 h-16 text-primary mx-auto mb-6 animate-scale-in" />
          <h2 className="text-3xl lg:text-display-sm font-semibold tracking-tight mb-6 animate-fade-in">
            Apple-grade security
          </h2>
          <p className="text-lg text-muted-foreground mb-12 leading-relaxed animate-slide-up">
            Every transaction is protected by the same technology that secures Face ID and Apple Pay.
            Payment data is encrypted and tokenized, never stored on your device or our servers.
          </p>

          <div className="grid md:grid-cols-2 gap-6 text-left">
            {[
              "Secure Enclave protection",
              "Advanced tokenization",
              "Apple authentication",
              "PCI DSS compliant",
            ].map((feature, index) => (
              <div
                key={feature}
                className="flex items-center gap-3 p-4 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Merchant Dashboard */}
      <section className="py-20 lg:py-32 bg-apple-gray">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <BarChart3 className="w-16 h-16 text-primary mx-auto mb-6 animate-scale-in" />
          <h2 className="text-3xl lg:text-display-sm font-semibold tracking-tight mb-6 animate-fade-in">
            Powerful merchant dashboard
          </h2>
          <p className="text-lg text-muted-foreground mb-12 leading-relaxed animate-slide-up">
            Track every transaction, monitor sales performance, and access detailed analytics —
            all in real-time from your dedicated merchant portal.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {["Advanced Analytics", "Sales Reporting", "Real-time Monitoring"].map(
              (feature, index) => (
                <div
                  key={feature}
                  className="p-6 bg-background rounded-xl animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <h3 className="font-semibold text-lg">{feature}</h3>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 lg:py-48 bg-foreground text-background relative overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 bg-gradient-radial from-white/10 to-transparent"
        />
        
        <AnimatedSection className="max-w-5xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl lg:text-display-lg font-semibold tracking-tight mb-10">
            Start accepting payments today
          </h2>
          <p className="text-2xl opacity-90 mb-12 max-w-3xl mx-auto">
            No setup fees. No monthly costs. Just seamless payments.
          </p>
          <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.4 }}>
            <Button asChild size="lg" variant="secondary" className="text-lg px-10 py-7 h-auto">
              <Link to="/contact">Get Started</Link>
            </Button>
          </motion.div>
        </AnimatedSection>
      </section>

      <Footer />
    </div>
  );
};

export default TapToPay;
