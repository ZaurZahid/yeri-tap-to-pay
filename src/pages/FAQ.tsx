import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "What is Tap to Pay on iPhone?",
      answer:
        "Tap to Pay on iPhone transforms your iPhone into a complete payment terminal, allowing you to accept contactless credit cards, debit cards, and digital wallets like Apple Pay — without any additional hardware.",
    },
    {
      question: "Do I need special hardware?",
      answer:
        "No! That's the beauty of Tap to Pay. You only need an iPhone XS or later running iOS 15.5 or above, and the Yeri Tap to Pay app. No card readers, no terminals, no cables.",
    },
    {
      question: "Is it secure?",
      answer:
        "Absolutely. Every transaction uses Apple's Secure Enclave technology, the same security that protects Face ID and Apple Pay. Payment data is tokenized and encrypted, never stored on your device or our servers. We're fully PCI DSS compliant.",
    },
    {
      question: "What payment methods are supported?",
      answer:
        "Tap to Pay supports all major contactless credit and debit cards (Visa, Mastercard, American Express, Discover), Apple Pay, Google Pay, and other NFC-enabled digital wallets.",
    },
    {
      question: "How much does it cost?",
      answer:
        "We offer transparent, competitive pricing with no setup fees or monthly costs. You only pay a small percentage per transaction. Contact our sales team for detailed pricing information tailored to your business volume.",
    },
    {
      question: "Can I use this for my business?",
      answer:
        "Yes! Tap to Pay is perfect for retail stores, restaurants, service providers, delivery businesses, market vendors, and any business that wants to accept payments quickly and securely.",
    },
    {
      question: "How long does it take to get started?",
      answer:
        "You can start accepting payments in minutes. Simply download the Yeri app, complete the quick setup process, and you're ready to go. No waiting for hardware to arrive.",
    },
    {
      question: "What other services does Yeri offer?",
      answer:
        "Beyond Tap to Pay, we provide comprehensive payment solutions including transit and mobility systems, digital wallet infrastructure, PSP aggregation services, loyalty programs, and hardware manufacturing for public transportation.",
    },
    {
      question: "Is customer support available?",
      answer:
        "Yes! We provide 24/7 dedicated support for all our customers. Our expert team is always available to help you with any questions or issues.",
    },
    {
      question: "Can I see transaction history and analytics?",
      answer:
        "Yes, your merchant dashboard provides real-time transaction monitoring, detailed sales reports, and comprehensive analytics to help you understand and grow your business.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-20 bg-background">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-display-lg font-semibold tracking-tight mb-6 animate-fade-in">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-muted-foreground animate-slide-up">
            Everything you need to know about Yeri and our services
          </p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20 lg:py-32 bg-apple-gray">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-background rounded-xl px-6 border-none animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <AccordionTrigger className="text-left font-semibold hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FAQ;
