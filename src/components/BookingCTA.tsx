import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin } from "lucide-react";

const BookingCTA = () => {
  return (
    <section
      id="contact"
      className="py-20 lg:py-32 bg-primary relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-gold rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="text-gold font-semibold text-sm uppercase tracking-wider mb-4 block">
              Ready to Explore?
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
              Book Your Cape Town Adventure Today
            </h2>
            <p className="text-primary-foreground/70 text-lg mb-8">
              Reserve your tour or shuttle with flexible cancellation and
              dedicated support. Let us make your South African journey
              unforgettable.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button variant="hero" size="xl">
                Book Online Now
              </Button>
              <Button variant="heroOutline" size="xl">
                Get Custom Quote
              </Button>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <a
                href="tel:+27123456789"
                className="flex items-center gap-3 text-primary-foreground/80 hover:text-gold transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <span>+27 76 352 9986</span>
              </a>
              <a
                href="mailto:info@capevista.co.za"
                className="flex items-center gap-3 text-primary-foreground/80 hover:text-gold transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <span>Toandfromtour@gmail.com</span>
              </a>
              <div className="flex items-center gap-3 text-primary-foreground/80">
                <div className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <span>Cape Town, Western Cape, South Africa</span>
              </div>
            </div>
          </div>

          {/* Right Content - Contact Form */}
          <div className="bg-primary-foreground/5 backdrop-blur-sm rounded-2xl p-6 lg:p-8 border border-primary-foreground/10">
            <h3 className="font-display text-2xl font-bold text-primary-foreground mb-6">
              Send Us a Message
            </h3>
            <form className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-primary-foreground/70 mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-gold transition-colors"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm text-primary-foreground/70 mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-gold transition-colors"
                    placeholder="Doe"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-primary-foreground/70 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-gold transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm text-primary-foreground/70 mb-2">
                  Service Interested In
                </label>
                <select className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground focus:outline-none focus:border-gold transition-colors">
                  <option value="">Select a service</option>
                  <option value="airport">Airport Shuttle</option>
                  <option value="peninsula">Cape Peninsula Tour</option>
                  <option value="winelands">Winelands Tour</option>
                  <option value="custom">Custom Tour</option>
                  <option value="corporate">Corporate Transfer</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-primary-foreground/70 mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-gold transition-colors resize-none"
                  placeholder="Tell us about your travel plans..."
                />
              </div>
              <Button variant="gold" className="w-full" size="lg">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingCTA;
