import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Terms = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h1 className="text-4xl lg:text-display-md font-semibold tracking-tight mb-6 animate-fade-in">
            Terms of Service
          </h1>
          <p className="text-muted-foreground mb-12 animate-slide-up">
            Last updated: January 15, 2024
          </p>

          <div className="prose prose-lg max-w-none space-y-8 text-muted-foreground">
            <section className="animate-slide-up">
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing and using Yeri's services, you accept and agree to be bound by the
                terms and provision of this agreement. If you do not agree to these terms, please
                do not use our services.
              </p>
            </section>

            <section className="animate-slide-up">
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                2. Service Description
              </h2>
              <p>
                Yeri provides payment processing services, including but not limited to Tap to Pay
                on iPhone, transit solutions, digital wallet infrastructure, and related financial
                technology services.
              </p>
            </section>

            <section className="animate-slide-up">
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                3. Account Registration
              </h2>
              <p>
                To use certain features of our services, you must register for an account. You
                agree to provide accurate, current, and complete information during the
                registration process and to update such information to keep it accurate, current,
                and complete.
              </p>
            </section>

            <section className="animate-slide-up">
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                4. Payment Terms
              </h2>
              <p>
                You agree to pay all fees and charges incurred in connection with your use of our
                services. All fees are non-refundable unless otherwise stated. We reserve the right
                to change our fees at any time with reasonable notice.
              </p>
            </section>

            <section className="animate-slide-up">
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                5. Security and Compliance
              </h2>
              <p>
                You agree to comply with all applicable laws, regulations, and industry standards,
                including PCI DSS requirements. You are responsible for maintaining the security of
                your account credentials and for all activities that occur under your account.
              </p>
            </section>

            <section className="animate-slide-up">
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                6. Limitation of Liability
              </h2>
              <p>
                To the maximum extent permitted by law, Yeri shall not be liable for any indirect,
                incidental, special, consequential, or punitive damages, or any loss of profits or
                revenues, whether incurred directly or indirectly.
              </p>
            </section>

            <section className="animate-slide-up">
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                7. Contact Information
              </h2>
              <p>
                For questions about these Terms of Service, please contact us at legal@yeri.com.
              </p>
            </section>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Terms;
