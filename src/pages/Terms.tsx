import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Terms = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      <section class="text-black">
        <div class="min-h-screen flex flex-col">
          <section class="flex-1">
            <section class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
              <div class="flex flex-col lg:flex-row gap-10">
                <article class="flex-1">
                  <header class="my-10">
                    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight mb-3">
                      Terms &amp; Conditions
                    </h1>
                    <p class="text-sm text-black">
                      Effective Date:
                      <span class="font-medium text-black">
                        30 November 2025
                      </span>
                    </p>
                    <p class="mt-4 text-sm text-black leading-relaxed">
                      The following terms and conditions (“Terms”) constitute a
                      legally binding agreement between you (“you”, “your”) and
                      Elfa Transport LLC (“YERI”, “we”, “our” or “us”) governing
                      your use of our services, including payment processing,
                      Tap-to-Pay, wallet, POS, transit ticketing, mobile
                      application, and any related hardware or software
                      (collectively, the “Services”). By using the Services, you
                      represent that you have read and accepted these Terms.
                    </p>
                    <p class="mt-3 text-sm text-black leading-relaxed">
                      Elfa Transport LLC is a California corporation with its
                      principal office in San Ramon, California, USA. All
                      intellectual property rights and ownership of the Services
                      are held exclusively by Elfa Transport LLC, including any
                      rights in Azerbaijan through Yeri LLC, which is only a
                      local operational entity.
                    </p>
                    <p class="mt-3 text-sm text-black leading-relaxed">
                      This agreement consists of three parts:
                    </p>
                    <ul class="mt-2 text-sm text-black space-y-1 list-disc pl-5">
                      <li>
                        Part One: General terms governing your use of the
                        Services.
                      </li>
                      <li>
                        Part Two: Terms relating to payment processing and
                        financial transactions.
                      </li>
                      <li>
                        Part Three: Additional legal provisions, including
                        liability, privacy, and dispute resolution.
                      </li>
                    </ul>
                    <p class="mt-3 text-sm text-black leading-relaxed">
                      In order to use our Services, you must accept these Terms
                      along with our Privacy Policy. By accepting, you confirm
                      you have read and understood both.
                    </p>
                  </header>

                  <nav class="mb-10 rounded-2xl">
                    <p class="text-xs font-semibold text-black uppercase tracking-[0.18em] mb-3">
                      Contents
                    </p>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-black">
                      <a
                        href="#part-one"
                        class="hover:text-emerald-400 transition-colors"
                      >
                        Part One – General Services
                      </a>
                      <a
                        href="#part-two"
                        class="hover:text-emerald-400 transition-colors"
                      >
                        Part Two – Payment Processing
                      </a>
                      <a
                        href="#part-three"
                        class="hover:text-emerald-400 transition-colors"
                      >
                        Part Three – Legal Terms
                      </a>
                      <a
                        href="#disputes"
                        class="hover:text-emerald-400 transition-colors"
                      >
                        Disputes &amp; Governing Law
                      </a>
                    </div>
                  </nav>

                  <section id="part-one" class="mb-10 scroll-mt-24">
                    <h2 class="text-xl sm:text-2xl font-semibold tracking-tight mb-4">
                      Part One – General Services
                    </h2>

                    <section class="mb-6">
                      <h3 class="text-base font-semibold text-black mb-2">
                        1. General
                      </h3>
                      <ol class="space-y-2 text-sm text-black list-decimal pl-5">
                        <li>
                          The Services allow you to accept payments from
                          customers (“Cardholders”) via mobile devices, our
                          mobile app (“Yeri App”), POS terminals, NFC
                          Tap-to-Pay, and other card acceptance methods.
                        </li>
                        <li>
                          Use of the Services requires compatible devices and
                          internet connectivity, supplied by third parties. You
                          are solely responsible for any related fees. A list of
                          supported devices and accepted payment methods is
                          available on our website.
                        </li>
                        <li>
                          Transactions will be processed through YERI servers.
                          All funds will first be received by Elfa Transport
                          LLC, then paid out to your designated bank account
                          (“Payout”), minus applicable fees.
                        </li>
                        <li>
                          Fees and subscription plans may apply. Current pricing
                          and fees are published on our website and may change
                          at our discretion.
                        </li>
                        <li>
                          We reserve the right to suspend, limit, or terminate
                          Services for maintenance, compliance, or suspicion of
                          illicit activity.
                        </li>
                        <li>
                          We may update, modify, or terminate the Services at
                          any time without prior notice.
                        </li>
                        <li>
                          Third parties may be appointed to fulfill our
                          obligations under these Terms.
                        </li>
                      </ol>
                    </section>

                    <section class="mb-6">
                      <h3 class="text-base font-semibold text-black mb-2">
                        2. Yeri Account
                      </h3>
                      <ol class="space-y-2 text-sm text-black list-decimal pl-5">
                        <li>
                          To use the Services, you must register for a Yeri
                          Account. All information must be accurate, current,
                          and complete. Only one account per person or business
                          is allowed unless additional accounts are explicitly
                          approved.
                        </li>
                        <li>
                          The account name should clearly identify your
                          business. The name and contact number may appear on
                          Cardholder statements.
                        </li>
                        <li>
                          We may perform identity verification, anti-money
                          laundering checks, or credit checks, and may require
                          documentation. Access to Services may be limited until
                          verification is complete.
                        </li>
                        <li>
                          Funds owed to you will be segregated and held in a
                          bank account in accordance with applicable law. You
                          are responsible for providing accurate bank account
                          information.
                        </li>
                        <li>
                          Accounts inactive for 60 days after registration or
                          for 18 consecutive months may be closed. Remaining
                          funds will be handled in accordance with these Terms.
                        </li>
                      </ol>
                    </section>

                    <section class="mb-6">
                      <h3 class="text-base font-semibold text-black mb-2">
                        3. Restrictions on Use
                      </h3>
                      <ol class="space-y-2 text-sm text-black list-decimal pl-5">
                        <li>
                          Services may only be used for legitimate business
                          purposes. Illegal or prohibited activities, including
                          fraud, money laundering, or infringing third-party
                          rights, are strictly forbidden.
                        </li>
                        <li>Users must be at least 18 years old.</li>
                        <li>
                          All users must comply with relevant card network rules
                          (Visa, Mastercard, etc.).
                        </li>
                        <li>
                          Transactions cannot include cashing checks, accepting
                          payments for unrelated third-party goods, or other
                          prohibited activities.
                        </li>
                        <li>
                          YERI may suspend or reverse transactions suspected of
                          violating these Terms.
                        </li>
                      </ol>
                    </section>

                    <section class="mb-6">
                      <h3 class="text-base font-semibold text-black mb-2">
                        4. Terminals &amp; Software
                      </h3>
                      <ol class="space-y-2 text-sm text-black list-decimal pl-5">
                        <li>
                          Terminals may be purchased, leased, or borrowed. Only
                          one terminal per account unless additional ones are
                          explicitly approved.
                        </li>
                        <li>Terminals cannot be sold, rented, or modified.</li>
                        <li>
                          All app updates must be installed to continue using
                          the Services.
                        </li>
                      </ol>
                    </section>

                    <section class="mb-6">
                      <h3 class="text-base font-semibold text-black mb-2">
                        5. Obligations
                      </h3>
                      <ol class="space-y-2 text-sm text-black list-decimal pl-5">
                        <li>
                          Monitor account and transactions, refund errors
                          promptly.
                        </li>
                        <li>
                          Provide equal or better payment terms to card users
                          compared to cash payments.
                        </li>
                        <li>
                          Display Yeri branding or legal notices at your
                          business location if required.
                        </li>
                        <li>
                          Comply with PCI-DSS and other applicable payment
                          security standards.
                        </li>
                      </ol>
                    </section>

                    <section class="mb-6">
                      <h3 class="text-base font-semibold text-black mb-2">
                        6. Additional Services
                      </h3>
                      <p class="text-sm text-black">
                        YERI may provide additional services, including wallet
                        features, Tap-to-Pay, transit ticketing, and
                        integrations with third-party partner applications.
                        Separate terms may apply.
                      </p>
                    </section>
                  </section>

                  <section id="part-two" class="mb-10 scroll-mt-24">
                    <h2 class="text-xl sm:text-2xl font-semibold tracking-tight mb-4">
                      Part Two – Payment Processing
                    </h2>

                    <section class="mb-6">
                      <h3 class="text-base font-semibold text-black mb-2">
                        7. Funds and Payouts
                      </h3>
                      <ol class="space-y-2 text-sm text-black list-decimal pl-5">
                        <li>
                          You authorize YERI and financial partners to hold,
                          receive, and disburse funds on your behalf.
                        </li>
                        <li>No interest accrues on funds held by YERI.</li>
                        <li>
                          Payouts may be delayed if transactions are under
                          investigation, disputed, or if required by law.
                        </li>
                      </ol>
                    </section>

                    <section class="mb-6">
                      <h3 class="text-base font-semibold text-black mb-2">
                        8. Reserve
                      </h3>
                      <ol class="space-y-2 text-sm text-black list-decimal pl-5">
                        <li>
                          YERI may withhold a reserve to secure performance
                          obligations.
                        </li>
                        <li>
                          Reserves may be used to offset fees, chargebacks, or
                          other amounts owed.
                        </li>
                        <li>
                          Failure to pay amounts owed upon demand may incur
                          additional collection costs.
                        </li>
                      </ol>
                    </section>

                    <section class="mb-6">
                      <h3 class="text-base font-semibold text-black mb-2">
                        9. Chargebacks
                      </h3>
                      <ol class="space-y-2 text-sm text-black list-decimal pl-5">
                        <li>
                          Transactions may be reversed if disputed,
                          unauthorized, or otherwise in violation of these
                          Terms.
                        </li>
                        <li>
                          You must assist in investigating chargebacks.
                          Excessive chargebacks may result in account suspension
                          or reserve withholding.
                        </li>
                      </ol>
                    </section>

                    <section class="mb-6">
                      <h3 class="text-base font-semibold text-black mb-2">
                        10. Refunds
                      </h3>
                      <ol class="space-y-2 text-sm text-black list-decimal pl-5">
                        <li>
                          Refunds must comply with the original transaction
                          amount and applicable network rules.
                        </li>
                        <li>
                          Cash refunds are prohibited unless legally required.
                        </li>
                      </ol>
                    </section>

                    <section class="mb-6">
                      <h3 class="text-base font-semibold text-black mb-2">
                        11. Taxes
                      </h3>
                      <ol class="space-y-2 text-sm text-black list-decimal pl-5">
                        <li>
                          You are responsible for all applicable taxes. YERI
                          disclaims liability for tax collection.
                        </li>
                        <li>
                          Taxes must be included in transaction amounts, unless
                          otherwise legally required.
                        </li>
                      </ol>
                    </section>
                  </section>

                  <section id="part-three" class="mb-10 scroll-mt-24">
                    <h2 class="text-xl sm:text-2xl font-semibold tracking-tight mb-4">
                      Part Three – Legal Terms
                    </h2>

                    <section class="mb-6">
                      <h3 class="text-base font-semibold text-black mb-2">
                        12. Liability
                      </h3>
                      <ol class="space-y-2 text-sm text-black list-decimal pl-5">
                        <li>
                          YERI is not liable for indirect, incidental, or
                          consequential damages.
                        </li>
                        <li>
                          Liability is limited to fees collected in the prior
                          three months.
                        </li>
                        <li>
                          Services are provided “as is” and may be interrupted
                          or unavailable.
                        </li>
                      </ol>
                    </section>

                    <section class="mb-6">
                      <h3 class="text-base font-semibold text-black mb-2">
                        13. Indemnification
                      </h3>
                      <p class="text-sm text-black">
                        You agree to indemnify and hold YERI harmless from
                        claims arising from your use of the Services, violation
                        of laws, or infringement of third-party rights.
                      </p>
                    </section>

                    <section class="mb-6">
                      <h3 class="text-base font-semibold text-black mb-2">
                        14. Privacy &amp; Data Protection
                      </h3>
                      <ol class="space-y-2 text-sm text-black list-decimal pl-5">
                        <li>
                          You must comply with applicable data protection laws.
                        </li>
                        <li>
                          Data collected through YERI Services may only be used
                          as permitted.
                        </li>
                        <li>
                          You must promptly respond to data access or deletion
                          requests.
                        </li>
                      </ol>
                    </section>

                    <section class="mb-6">
                      <h3 class="text-base font-semibold text-black mb-2">
                        15. Third Parties
                      </h3>
                      <p class="text-sm text-black">
                        YERI is not responsible for the quality, price, or other
                        obligations of third-party goods or services.
                      </p>
                    </section>

                    <section class="mb-6">
                      <h3 class="text-base font-semibold text-black mb-2">
                        16. Termination
                      </h3>
                      <ol class="space-y-2 text-sm text-black list-decimal pl-5">
                        <li>Either party may terminate at any time.</li>
                        <li>
                          Termination does not relieve obligations incurred
                          prior to closure.
                        </li>
                        <li>
                          Reserves may be held for up to 13 months to cover
                          potential chargebacks.
                        </li>
                      </ol>
                    </section>

                    <section class="mb-6">
                      <h3 class="text-base font-semibold text-black mb-2">
                        17. Communication &amp; Support
                      </h3>

                      <h4 class="text-sm font-semibold text-black mb-1">
                        17.1. Electronic Communication
                      </h4>
                      <p class="text-sm text-black mb-3">
                        YOU CONSENT TO US SENDING MESSAGES TO YOUR EMAIL, MOBILE
                        DEVICE, OR IN-APP MESSAGES ABOUT YOUR ACCOUNT AND/OR OUR
                        SERVICES, INCLUDING PROMOTIONAL OR MARKETING
                        COMMUNICATIONS. Standard messaging/data rates may apply.
                      </p>

                      <h4 class="text-sm font-semibold text-black mb-1">
                        17.2. Email &amp; Notices
                      </h4>
                      <p class="text-sm text-black mb-3">
                        All notices or official communication will be sent to
                        the email registered in your Account. Emails are
                        considered received within 24 hours unless delivery
                        failure is reported.
                      </p>

                      <h4 class="text-sm font-semibold text-black mb-1">
                        17.3. Opt-out Options
                      </h4>
                      <p class="text-sm text-black mb-2">
                        You may opt-out of marketing emails, SMS, or other
                        notifications by:
                      </p>
                      <ul class="text-sm text-black list-disc pl-5 mb-3 space-y-1">
                        <li>
                          Updating preferences in the Yeri Preference Center, or
                        </li>
                        <li>Replying “STOP” to SMS notifications.</li>
                      </ul>

                      <h4 class="text-sm font-semibold text-black mb-1">
                        17.4. Customer Support Channels
                      </h4>
                      <ul class="text-sm text-black list-disc pl-5 mb-3 space-y-1">
                        <li>
                          Email:{" "}
                          <a
                            href="mailto:support@yeri.az"
                            class="text-emerald-400 underline"
                          >
                            support@yeri.az
                          </a>
                        </li>
                        <li>Phone (US): +1 (413) 416 - 5142</li>
                        <li>
                          In-App Chat Support: Accessible via your Yeri App
                        </li>
                        <li>
                          Online Help Center:{" "}
                          <span class="text-emerald-400">support.yeri.az</span>
                        </li>
                      </ul>

                      <h4 class="text-sm font-semibold text-black mb-1">
                        17.5. Address Changes &amp; Communication Accuracy
                      </h4>
                      <p class="text-sm text-black mb-3">
                        You must keep at least one active email and phone number
                        in your Account. Yeri is not liable for missed
                        communications due to outdated contact information.
                      </p>

                      <h4 class="text-sm font-semibold text-black mb-1">
                        17.6. Mail Communication
                      </h4>
                      <p class="text-sm text-black">
                        When applicable, notices may also be sent by regular
                        mail to the physical address on your Account. Mail is
                        considered received five (5) Business Days after
                        posting.
                      </p>
                    </section>

                    <section class="mb-6">
                      <h3 class="text-base font-semibold text-black mb-2">
                        18. Intellectual Property
                      </h3>
                      <ol class="space-y-2 text-sm text-black list-decimal pl-5">
                        <li>
                          All intellectual property, including software,
                          trademarks, content, and hardware, is owned
                          exclusively by Elfa Transport LLC.
                        </li>
                        <li>
                          You are granted a limited license to access the
                          Services for your business purposes.
                        </li>
                        <li>
                          Unauthorized copying, modification, or sublicensing is
                          prohibited.
                        </li>
                      </ol>
                    </section>

                    <section class="mb-6">
                      <h3 class="text-base font-semibold text-black mb-2">
                        19. Amendments
                      </h3>
                      <p class="text-sm text-black">
                        YERI may update Terms at any time. Continued use of
                        Services constitutes acceptance of revised Terms.
                      </p>
                    </section>

                    <section class="mb-6">
                      <h3 class="text-base font-semibold text-black mb-2">
                        20. Severability
                      </h3>
                      <p class="text-sm text-black">
                        If any term is invalid, the remainder remains
                        enforceable.
                      </p>
                    </section>

                    <section class="mb-6">
                      <h3 class="text-base font-semibold text-black mb-2">
                        21. Assignment
                      </h3>
                      <ol class="space-y-2 text-sm text-black list-decimal pl-5">
                        <li>YERI may assign its rights freely.</li>
                        <li>
                          Users may not assign rights without YERI’s prior
                          consent.
                        </li>
                      </ol>
                    </section>

                    <section id="disputes" class="mb-2 scroll-mt-24">
                      <h3 class="text-base font-semibold text-black mb-2">
                        22. Disputes &amp; Governing Law
                      </h3>
                      <ol class="space-y-2 text-sm text-black list-decimal pl-5">
                        <li>
                          Disputes will be resolved via binding arbitration in
                          accordance with applicable rules, or local small
                          claims court where allowed.
                        </li>
                        <li>
                          Terms are governed by California law, without regard
                          to conflicts of law rules.
                        </li>
                      </ol>
                    </section>
                  </section>
                </article>
              </div>
            </section>
          </section>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Terms;
