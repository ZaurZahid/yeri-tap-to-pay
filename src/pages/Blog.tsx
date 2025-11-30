import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";

const Blog = () => {
  const posts = [
    {
      id: "tap-to-pay-revolution",
      title: "The Tap to Pay Revolution: How iPhone is Transforming Payments",
      excerpt:
        "Discover how Tap to Pay on iPhone is eliminating the need for traditional payment terminals and revolutionizing how businesses accept payments.",
      date: "2024-01-15",
      category: "Innovation",
    },
    {
      id: "transit-future",
      title: "The Future of Public Transit: From Cards to Digital Wallets",
      excerpt:
        "Explore how modern transit systems are embracing contactless payments and mobile wallets to create seamless passenger experiences.",
      date: "2024-01-10",
      category: "Transit",
    },
    {
      id: "payment-security",
      title: "Understanding Payment Security: Tokenization and Encryption",
      excerpt:
        "A deep dive into how modern payment systems protect your data using advanced tokenization and encryption technologies.",
      date: "2024-01-05",
      category: "Security",
    },
    {
      id: "small-business-guide",
      title: "Complete Guide to Accepting Payments for Small Businesses",
      excerpt:
        "Everything small business owners need to know about accepting digital payments, from setup to best practices.",
      date: "2023-12-28",
      category: "Business",
    },
    {
      id: "contactless-adoption",
      title: "Contactless Payment Adoption: Statistics and Trends",
      excerpt:
        "The latest data on contactless payment growth worldwide and what it means for businesses of all sizes.",
      date: "2023-12-20",
      category: "Industry",
    },
    {
      id: "digital-wallets",
      title: "Building Digital Wallet Ecosystems: A Technical Overview",
      excerpt:
        "An in-depth look at the architecture and technology behind modern digital wallet platforms and card issuance systems.",
      date: "2023-12-15",
      category: "Technology",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-20 bg-background">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-display-lg font-semibold tracking-tight mb-6 animate-fade-in">
            Blog
          </h1>
          <p className="text-xl text-muted-foreground animate-slide-up">
            Insights, updates, and stories from the world of payments
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 lg:py-32 bg-apple-gray">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className="group bg-background rounded-xl overflow-hidden hover-lift animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="aspect-[16/9] bg-muted"></div>
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-3 text-sm text-muted-foreground">
                    <span className="font-medium text-primary">{post.category}</span>
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                    Read more <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
