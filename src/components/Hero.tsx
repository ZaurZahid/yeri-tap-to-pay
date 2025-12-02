import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import heroImage from "@/assets/hero-pay-img-2.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="text-center lg:text-left animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-display-md font-semibold tracking-tight mb-6">
              Accept payments.
              <br />
              <span className="text-gradient">Instantly.</span>
              <br />
              On iPhone.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 lg:mb-10 max-w-2xl mx-auto lg:mx-0">
              With Yeri Tap to Pay on iPhone, merchants can accept contactless
              payments — no hardware needed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button asChild size="lg" className="text-base">
                <Link to="/contact">Get Started</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-base">
                <Link to="/tap-to-pay" className="flex items-center gap-2">
                  <Play size={18} />
                  Watch Demo
                </Link>
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-slide-up">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src={heroImage}
                alt="Tap to Pay on iPhone - contactless payment"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
