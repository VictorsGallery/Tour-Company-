import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-cape-town.jpg";
import { MapPin, Star, Shield } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Cape Town panoramic view with Table Mountain at sunset"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 lg:px-8 relative z-10 pt-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 animate-fade-up">
            <Star className="w-4 h-4 text-gold fill-gold" />
            <span className="text-sm text-primary-foreground font-medium">Rated 4.9 Stars by 500+ Travelers</span>
          </div>

          {/* Heading */}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary-foreground leading-tight mb-6 animate-fade-up animation-delay-100">
            Discover Cape Town's
            <span className="block text-gold">Natural Beauty</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-xl mb-8 animate-fade-up animation-delay-200">
            Comfortable, reliable touring and shuttle services. From airport transfers to unforgettable adventures across the Western Cape.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-up animation-delay-300">
            <Button asChild variant="hero" size="xl">
              <a href="#contact">Book Your Tour</a>
            </Button>
            <Button asChild variant="heroOutline" size="xl">
              <a href="#services">View Services</a>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap gap-6 animate-fade-up animation-delay-400">
            <div className="flex items-center gap-2 text-primary-foreground/70">
              <MapPin className="w-5 h-5" />
              <span className="text-sm">Local Expert Guides</span>
            </div>
            <div className="flex items-center gap-2 text-primary-foreground/70">
              <Shield className="w-5 h-5" />
              <span className="text-sm">Licensed & Insured</span>
            </div>
            <div className="flex items-center gap-2 text-primary-foreground/70">
              <Star className="w-5 h-5" />
              <span className="text-sm">Free Cancellation</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
