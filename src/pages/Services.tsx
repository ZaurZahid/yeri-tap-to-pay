import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import transitImage from "@/assets/transit-mobility.jpg";
import securityImage from "@/assets/transit.jpeg";
import paymentImage from "@/assets/payments-platforms.webp"
import digitalImage from "@/assets/digital-card.jpg"
import loyaltyImage from "@/assets/loyalty.jpg"

const Services = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Header */}
      <section className="pt-40 pb-24 bg-background">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-display-xl font-semibold tracking-tight mb-10 animate-fade-in">
            Our Services
          </h1>
          <p className="text-2xl text-muted-foreground animate-slide-up max-w-3xl mx-auto leading-relaxed">
            Comprehensive payment and fintech solutions for modern businesses
          </p>
        </div>
      </section>

      {/* Services */}
      <section id="transit" className="bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ServiceCard
            title="Transit & Mobility Solutions"
            description="Transform public transportation with our comprehensive closed-loop transit card systems, seamless Apple Wallet and NFC ticketing integration, advanced fare collection platforms, and sophisticated back-office management systems. Support for QR, NFC, and EMV payments ensures your transit network is ready for the future."
            image={transitImage}
            link="/contact"
          />
        </div>
      </section>

      <section id="loyalty" className="bg-apple-gray">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ServiceCard
            title="Loyalty, Membership & Access Cards"
            description="Build customer loyalty with digital passes that live in your customers' mobile wallets. Our platform enables seamless digital loyalty and membership card provisioning, NFC verification for secure access control, automated wallet pass management, and comprehensive reward program systems."
            image={loyaltyImage}
            link="/contact"
            reverse
          />
        </div>
      </section>

      <section id="platform" className="bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ServiceCard
            title="Payment Platform Integration (PSP Aggregator)"
            description="Simplify your payment operations with our unified PSP aggregator platform. Connect to multiple payment service providers through a single API, intelligent transaction routing for optimal processing, full cross-border payment support, automated settlement workflows, and built-in compliance management modules."
            image={paymentImage}
            link="/contact"
          />
        </div>
      </section>

      <section id="hardware" className="bg-apple-gray">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ServiceCard
            title="Public Transport Hardware Manufacturing"
            description="We design and manufacture industrial-grade transit hardware including NFC validators for fare collection, advanced gate readers for access control, ruggedized bus terminals, and enterprise transit infrastructure solutions built to last."
            image={securityImage}
            link="/contact"
            reverse
          />
        </div>
      </section>

      <section id="wallets" className="bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-20 lg:pb-32">
          <ServiceCard
            title="Digital Wallet & Card Issuance Infrastructure"
            description="Launch your own payment ecosystem with our white-label wallet and card issuance platform. Support closed-loop card programs, seamless Apple Wallet and Google Wallet provisioning, complete card lifecycle management, secure tokenization infrastructure, and comprehensive payment processing capabilities."
            image={digitalImage}
            link="/contact"
          />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
