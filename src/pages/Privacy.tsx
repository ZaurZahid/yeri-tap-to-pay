import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Privacy = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h1 className="text-4xl lg:text-display-md font-semibold tracking-tight mb-6 animate-fade-in">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground mb-12 animate-slide-up">
            Last updated: January 15, 2024
          </p>

          <div className="prose prose-lg max-w-none space-y-8 text-muted-foreground">
            <section className="animate-slide-up">
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                1. Information We Collect
              </h2>
              <p>
                We collect information you provide directly to us, such as when you create an
                account, use our services, or communicate with us. This includes payment
                information, business details, and transaction data necessary to provide our
                services.
              </p>
            </section>

            <section className="animate-slide-up">
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                2. How We Use Your Information
              </h2>
              <p>
                We use the information we collect to provide, maintain, and improve our services,
                process transactions, send you technical notices and support messages, and comply
                with legal obligations.
              </p>
            </section>

            <section className="animate-slide-up">
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                3. Data Security
              </h2>
              <p>
                We implement appropriate technical and organizational measures to protect your
                personal information against unauthorized or unlawful processing, accidental loss,
                destruction, or damage. All payment data is encrypted using industry-standard
                protocols.
              </p>
            </section>

            <section className="animate-slide-up">
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                4. Data Retention
              </h2>
              <p>
                We retain your information for as long as necessary to provide our services, comply
                with legal obligations, resolve disputes, and enforce our agreements. Transaction
                data is retained in accordance with financial regulations.
              </p>
            </section>

            <section className="animate-slide-up">
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                5. Sharing of Information
              </h2>
              <p>
                We do not sell your personal information. We may share your information with
                service providers who perform services on our behalf, with your consent, or as
                required by law.
              </p>
            </section>

            <section className="animate-slide-up">
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                6. Your Rights
              </h2>
              <p>
                Depending on your location, you may have certain rights regarding your personal
                information, including the right to access, correct, delete, or restrict the
                processing of your information.
              </p>
            </section>

            <section className="animate-slide-up">
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                7. International Transfers
              </h2>
              <p>
                Your information may be transferred to and processed in countries other than your
                country of residence. We ensure appropriate safeguards are in place for such
                transfers.
              </p>
            </section>

            <section className="animate-slide-up">
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                8. Contact Us
              </h2>
              <p>
                If you have questions about this Privacy Policy, please contact us at
                privacy@yeri.com.
              </p>
            </section>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Privacy;
