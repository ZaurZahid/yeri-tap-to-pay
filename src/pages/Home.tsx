import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import FeatureGrid from "@/components/FeatureGrid";
import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import transitImage from "@/assets/transit-mobility.jpg";
import digitalImage from "@/assets/digital-card.jpg";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />

      {/* Tap to Pay Featured Section */}
      <section className="bg-apple-light py-24 lg:py-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection className="text-center mb-20">
            <h2 className="text-4xl lg:text-display-md font-semibold tracking-tight mb-8 leading-tight">
              Transform your iPhone into a
              <br />
              complete payment terminal
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
              No additional hardware. No complicated setup. Just tap and accept
              payments instantly.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
            >
              <Button asChild size="lg" className="text-base px-8 py-6 h-auto">
                <Link to="/tap-to-pay">Explore Tap to Pay</Link>
              </Button>
            </motion.div>
          </AnimatedSection>

          {/* Quick Benefits */}
          <div className="grid md:grid-cols-3 gap-12 lg:gap-16 mt-20">
            <AnimatedSection delay={0.1}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-center"
              >
                <div className="text-6xl lg:text-7xl font-bold mb-4">
                  <span className="text-gradient">0</span>
                </div>
                <p className="text-xl font-semibold mb-3">Hardware Required</p>
                <p className="text-muted-foreground text-lg">
                  Your iPhone is all you need
                </p>
              </motion.div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-center"
              >
                <div className="text-6xl lg:text-7xl font-bold mb-4">
                  <span className="text-gradient">&lt;1s</span>
                </div>
                <p className="text-xl font-semibold mb-3">Transaction Time</p>
                <p className="text-muted-foreground text-lg">
                  Lightning-fast payments
                </p>
              </motion.div>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-center"
              >
                <div className="text-6xl lg:text-7xl font-bold mb-4">
                  <span className="text-gradient">100%</span>
                </div>
                <p className="text-xl font-semibold mb-3">Secure</p>
                <p className="text-muted-foreground text-lg">
                  Apple-grade security built-in
                </p>
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ServiceCard
            title="Transit & Mobility Solutions"
            description="Power the future of public transportation with our comprehensive closed-loop transit systems, NFC ticketing, and Apple Wallet integration. From fare collection to real-time analytics, we provide end-to-end solutions for modern transit networks."
            image={transitImage}
            link="/services#transit"
          />

          <ServiceCard
            title="Digital Wallet & Card Issuance"
            description="Launch your own digital payment ecosystem with our white-label wallet platform. Issue virtual and physical cards, manage card lifecycles, and seamlessly integrate with Apple Wallet and Google Pay for maximum reach."
            image={digitalImage}
            link="/services#wallets"
            reverse
          />
        </div>
      </section>

      {/* Why Yeri */}
      <FeatureGrid />

      {/* CTA Section */}
      <section className="bg-foreground text-background py-32 lg:py-48 relative overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.03, 0.08, 0.03],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 bg-gradient-radial from-white/10 to-transparent"
        />

        <AnimatedSection className="max-w-5xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl lg:text-display-lg font-semibold tracking-tight mb-10">
            Ready to transform your payment experience?
          </h2>
          <p className="text-2xl opacity-90 mb-12 max-w-3xl mx-auto leading-relaxed">
            Join thousands of businesses already using Yeri
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
            >
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="text-lg px-10 py-7 h-auto"
              >
                <Link to="/contact">Get Started</Link>
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
            >
              <Button
                asChild
                size="lg"
                variant="outline"
                className="text-lg px-10 py-7 h-auto bg-transparent text-background border-background hover:bg-background/10"
              >
                <Link to="/tap-to-pay">Learn More</Link>
              </Button>
            </motion.div>
          </div>
        </AnimatedSection>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
