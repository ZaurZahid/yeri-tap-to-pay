import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FeatureGrid from "@/components/FeatureGrid";
import { Shield, Lock, Eye, AlertTriangle } from "lucide-react";
import securityFundamentalImage from "@/assets/security-fundamental.jpg";

const Features = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-20 bg-background">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-display-lg font-semibold tracking-tight mb-6 animate-fade-in">
            Features
          </h1>
          <p className="text-xl text-muted-foreground animate-slide-up">
            Everything you need to power your payment infrastructure
          </p>
        </div>
      </section>

      {/* Main Features Grid */}
      <FeatureGrid />

      {/* Security Deep Dive */}
      <section id="security" className="py-20 lg:py-32 bg-apple-gray">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <Shield className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="text-3xl lg:text-display-sm font-semibold tracking-tight mb-6">
              Security is fundamental
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We believe security and privacy are fundamental rights. Every
              transaction, every interaction, every piece of data is protected
              by enterprise-grade security that meets the highest global
              standards.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-16">
            <div className="rounded-2xl overflow-hidden shadow-xl animate-fade-in">
              <img
                src={securityFundamentalImage}
                alt="Security"
                className="w-full h-auto"
              />
            </div>

            <div className="space-y-8">
              <div className="animate-slide-up">
                <div className="w-12 h-12 mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <Lock className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">
                  End-to-End Encryption
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  All payment data is encrypted in transit and at rest using
                  industry-standard AES-256 encryption. Your data is never
                  accessible in plain text.
                </p>
              </div>

              <div
                className="animate-slide-up"
                style={{ animationDelay: "100ms" }}
              >
                <div className="w-12 h-12 mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">
                  PCI DSS Level 1 Compliant
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  We maintain the highest level of payment card industry
                  compliance, regularly audited by third-party security
                  assessors.
                </p>
              </div>

              <div
                className="animate-slide-up"
                style={{ animationDelay: "200ms" }}
              >
                <div className="w-12 h-12 mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <Eye className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">
                  Advanced Tokenization
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Sensitive payment credentials are replaced with secure tokens,
                  ensuring card numbers are never stored or transmitted in their
                  original form.
                </p>
              </div>

              <div
                className="animate-slide-up"
                style={{ animationDelay: "300ms" }}
              >
                <div className="w-12 h-12 mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">
                  Fraud Prevention
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Real-time fraud detection powered by machine learning monitors
                  every transaction for suspicious activity, protecting you and
                  your customers.
                </p>
              </div>
            </div>
          </div>

          {/* Compliance Badges */}
          <div className="grid md:grid-cols-4 gap-6 text-center">
            {[
              "PCI DSS",
              "EMV Certified",
              "SOC 2 Type II",
              "GDPR Compliant",
            ].map((badge, index) => (
              <div
                key={badge}
                className="p-6 bg-background rounded-xl animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <p className="font-semibold text-lg">{badge}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Features;
