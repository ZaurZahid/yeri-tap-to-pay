import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const BlogPost = () => {
  const { id } = useParams();

  // In a real app, this would fetch the post based on ID
  const post = {
    title: "The Tap to Pay Revolution: How iPhone is Transforming Payments",
    date: "2024-01-15",
    category: "Innovation",
    content: `
      The payments landscape is undergoing a dramatic transformation, and at the forefront of this revolution is Tap to Pay on iPhone. This innovative technology is fundamentally changing how businesses accept payments, eliminating the need for traditional point-of-sale hardware.

      ## The Problem with Traditional Payment Terminals

      For decades, businesses have relied on bulky, expensive payment terminals that require:
      - Significant upfront investment
      - Monthly rental or maintenance fees
      - Physical space at checkout
      - Complex installation and setup
      - Regular updates and maintenance

      These limitations have prevented many small businesses, mobile vendors, and service providers from easily accepting card payments.

      ## Enter Tap to Pay on iPhone

      Apple's introduction of Tap to Pay technology has revolutionized this space. By leveraging the NFC capabilities already built into modern iPhones, merchants can now accept contactless payments without any additional hardware.

      ### Key Advantages

      **Zero Hardware Costs**: No need to purchase or rent payment terminals. Your iPhone becomes your complete payment system.

      **Instant Setup**: Download the app, complete setup, and start accepting payments in minutes rather than days or weeks.

      **Portability**: Accept payments anywhere — at the customer's table, curbside, at markets, or on delivery routes.

      **Security**: Every transaction is protected by Apple's Secure Enclave technology, the same system that secures Face ID and Apple Pay.

      ## Real-World Applications

      ### Restaurants and Cafes
      Servers can process payments directly at the table, eliminating the need to take cards away from customers and significantly speeding up the payment process.

      ### Retail Stores
      Staff can assist customers anywhere in the store, complete transactions on the spot, and reduce checkout queues.

      ### Service Providers
      Hair salons, barbers, personal trainers, and consultants can accept payments immediately after service without investing in traditional POS systems.

      ### Mobile Vendors
      Food trucks, market stall operators, and mobile businesses can process payments without worrying about internet connectivity or carrying bulky equipment.

      ## The Technology Behind It

      Tap to Pay leverages several advanced technologies:

      - **NFC (Near Field Communication)**: Enables secure, contactless communication between the iPhone and payment cards or devices
      - **Secure Enclave**: A dedicated security chip that processes payment data in an isolated, encrypted environment
      - **Tokenization**: Replaces actual card numbers with secure tokens, ensuring sensitive data is never exposed
      - **EMV Compliance**: Meets all industry standards for secure payment processing

      ## Looking Ahead

      The introduction of Tap to Pay is just the beginning. We're seeing rapid adoption across industries, with businesses of all sizes embracing this technology. As more payment providers and developers integrate with the platform, we expect to see:

      - Expanded functionality including loyalty programs and digital receipts
      - Integration with business management tools
      - Support for additional payment types and currencies
      - Enhanced analytics and reporting capabilities

      ## Conclusion

      Tap to Pay on iPhone represents more than just a new way to accept payments — it's a fundamental shift in how we think about payment infrastructure. By removing barriers to entry and making sophisticated payment technology accessible to everyone, it's democratizing commerce in ways we're only beginning to understand.

      For businesses looking to modernize their payment acceptance, reduce costs, and improve customer experience, Tap to Pay isn't just an option — it's quickly becoming the standard.
    `,
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Article */}
      <article className="pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          {/* Back button */}
          <Button asChild variant="ghost" className="mb-8 -ml-4 animate-fade-in">
            <Link to="/blog" className="flex items-center gap-2">
              <ArrowLeft size={18} />
              Back to Blog
            </Link>
          </Button>

          {/* Header */}
          <div className="mb-12 animate-fade-in">
            <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
              <span className="font-medium text-primary">{post.category}</span>
              <span className="flex items-center gap-1">
                <Calendar size={14} />
                {new Date(post.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
            <h1 className="text-4xl lg:text-display-md font-semibold tracking-tight mb-6">
              {post.title}
            </h1>
          </div>

          {/* Featured Image */}
          <div className="aspect-[21/9] bg-muted rounded-xl mb-12 animate-slide-up"></div>

          {/* Content */}
          <div className="prose prose-lg max-w-none animate-slide-up">
            {post.content.split("\n\n").map((paragraph, index) => {
              if (paragraph.startsWith("##")) {
                return (
                  <h2 key={index} className="text-2xl font-semibold mt-12 mb-4">
                    {paragraph.replace("## ", "")}
                  </h2>
                );
              }
              if (paragraph.startsWith("###")) {
                return (
                  <h3 key={index} className="text-xl font-semibold mt-8 mb-3">
                    {paragraph.replace("### ", "")}
                  </h3>
                );
              }
              if (paragraph.startsWith("**") && paragraph.endsWith("**")) {
                return (
                  <p key={index} className="font-semibold mt-6 mb-2">
                    {paragraph.replace(/\*\*/g, "")}
                  </p>
                );
              }
              if (paragraph.startsWith("- ")) {
                return (
                  <li key={index} className="text-muted-foreground mb-2">
                    {paragraph.replace("- ", "")}
                  </li>
                );
              }
              return (
                <p key={index} className="text-muted-foreground leading-relaxed mb-6">
                  {paragraph}
                </p>
              );
            })}
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default BlogPost;
