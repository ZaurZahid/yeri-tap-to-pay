import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Shield, Zap, Globe } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-background">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-display-lg font-semibold tracking-tight mb-6 animate-fade-in">
            About Yeri
          </h1>
          <p className="text-xl text-muted-foreground animate-slide-up">
            Pioneering the future of payments and fintech
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 lg:py-32 bg-apple-gray">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl lg:text-display-sm font-semibold tracking-tight mb-8 text-center animate-fade-in">
            Our Mission
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6 animate-slide-up">
            At Yeri, we believe payments should be simple, secure, and accessible to everyone.
            We're building the infrastructure that powers the next generation of digital commerce —
            from contactless payments to transit solutions to digital wallets.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed animate-slide-up">
            Our technology serves millions of transactions daily, helping businesses of all sizes
            accept payments, manage transit systems, and build digital payment ecosystems with
            enterprise-grade security and reliability.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl lg:text-display-sm font-semibold tracking-tight mb-16 text-center animate-fade-in">
            Our Values
          </h2>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center animate-slide-up">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Security First</h3>
              <p className="text-muted-foreground leading-relaxed">
                Every line of code, every transaction, every interaction is built with security
                as the foundation. We protect what matters most — your business and your customers.
              </p>
            </div>

            <div className="text-center animate-slide-up" style={{ animationDelay: "100ms" }}>
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                <Zap className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Innovation</h3>
              <p className="text-muted-foreground leading-relaxed">
                We push boundaries and challenge conventions. From Tap to Pay to transit solutions,
                we're constantly innovating to make payments simpler and more accessible.
              </p>
            </div>

            <div className="text-center animate-slide-up" style={{ animationDelay: "200ms" }}>
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                <Globe className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Global Scale</h3>
              <p className="text-muted-foreground leading-relaxed">
                Built for businesses that think globally. Our infrastructure scales seamlessly
                from local merchants to international enterprises with full compliance support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 lg:py-32 bg-apple-gray">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="animate-slide-up">
              <div className="text-4xl lg:text-5xl font-bold text-primary mb-3">10M+</div>
              <p className="text-lg text-muted-foreground">Transactions Daily</p>
            </div>
            <div className="animate-slide-up" style={{ animationDelay: "100ms" }}>
              <div className="text-4xl lg:text-5xl font-bold text-primary mb-3">50+</div>
              <p className="text-lg text-muted-foreground">Countries Supported</p>
            </div>
            <div className="animate-slide-up" style={{ animationDelay: "200ms" }}>
              <div className="text-4xl lg:text-5xl font-bold text-primary mb-3">99.99%</div>
              <p className="text-lg text-muted-foreground">Uptime</p>
            </div>
            <div className="animate-slide-up" style={{ animationDelay: "300ms" }}>
              <div className="text-4xl lg:text-5xl font-bold text-primary mb-3">24/7</div>
              <p className="text-lg text-muted-foreground">Support</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
