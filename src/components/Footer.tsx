import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="about" className="bg-teal-dark text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <span className="font-display text-2xl font-bold text-primary-foreground mb-4 block">
              To and From Tours & Shuttle
            </span>
            <p className="text-primary-foreground/60 text-sm mb-6">
              Welcome to To and From Tours and Shuttles, a Cape Town–based
              touring and shuttle company dedicated to delivering reliable,
              comfortable, and professionally guided travel experiences across
              the Western Cape. Our name represents our commitment to excellence
              — taking you to South Africa’s most iconic destinations and
              bringing you from every journey safely, smoothly, and on time.
              From efficient airport transfers to carefully curated private and
              group tours, we provide transport solutions that are tailored,
              dependable, and customer focused.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-gold hover:text-teal-dark transition-all"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-gold hover:text-teal-dark transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-gold hover:text-teal-dark transition-all"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-primary-foreground mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {["Home", "Services", "Tours", "About Us", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase().replace(" ", "")}`}
                      className="text-primary-foreground/60 hover:text-gold transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-primary-foreground mb-4">
              Our Services
            </h4>
            <ul className="space-y-3">
              {[
                "Airport Shuttles",
                "Cape Peninsula Tours",
                "Winelands Tours",
                "Wildlife Tours",
                "Private Transfers",
                "Corporate Transport",
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-primary-foreground/60 hover:text-gold transition-colors text-sm"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-primary-foreground mb-4">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gold mt-0.5" />
                <div>
                  <p className="text-primary-foreground/60 text-sm">
                    +27 76 352 9986
                  </p>
                  <p className="text-primary-foreground/60 text-sm"></p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gold mt-0.5" />
                <div>
                  <p className="text-primary-foreground/60 text-sm">
                    toandfrom@gmail.com
                  </p>
                  <p className="text-primary-foreground/60 text-sm">
                    toandfrom@gmail.com
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold mt-0.5" />
                <p className="text-primary-foreground/60 text-sm">
                  Cape Town, Western Cape
                  <br />
                  South Africa
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/50">
            <p>
              © {currentYear} To & From Tours and Shuttles. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-gold transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-gold transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
