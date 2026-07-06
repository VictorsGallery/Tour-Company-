import { Bus, MapPinned, Users, Briefcase } from "lucide-react";
import shuttleImage from "@/assets/shuttle-service.jpg";
import tourImage from "@/assets/tour-peninsula.jpg";

const Services = () => {
  const shuttleServices = [
    { icon: <Bus className="w-5 h-5" />, text: "Airport pickups and drop-offs" },
    { icon: <MapPinned className="w-5 h-5" />, text: "Point-to-point transfers" },
    { icon: <Briefcase className="w-5 h-5" />, text: "Corporate transportation" },
    { icon: <Users className="w-5 h-5" />, text: "Group travel logistics" },
  ];

  return (
    <section id="services" className="py-20 lg:py-32 bg-gradient-warm">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-4 block">What We Offer</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Your Journey, Our Priority
          </h2>
          <p className="text-muted-foreground text-lg">
            From seamless airport transfers to breathtaking customized tours, we ensure every mile is memorable.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Shuttle Services Card */}
          <div className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-500">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={shuttleImage}
                alt="Professional shuttle service vehicle"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="p-6 lg:p-8">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4">
                <Bus className="w-6 h-6" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-3">Shuttle Services</h3>
              <p className="text-muted-foreground mb-6">
                Our secure and dependable vehicle fleet ensures you get where you need to be — on time and stress-free.
              </p>
              <ul className="space-y-3">
                {shuttleServices.map((service, index) => (
                  <li key={index} className="flex items-center gap-3 text-foreground/80">
                    <span className="text-primary">{service.icon}</span>
                    <span>{service.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tours Card */}
          <div className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-500">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={tourImage}
                alt="Scenic Cape Peninsula coastal tour"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="p-6 lg:p-8">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 text-accent mb-4">
                <MapPinned className="w-6 h-6" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-3">Customized Tours</h3>
              <p className="text-muted-foreground mb-6">
                Explore famous destinations like Cape Peninsula, Table Mountain, wine regions, and wildlife spots tailored to your interests.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-foreground/80">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  <span>Full-day Cape Peninsula Tours</span>
                </li>
                <li className="flex items-center gap-3 text-foreground/80">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  <span>Table Mountain Adventures</span>
                </li>
                <li className="flex items-center gap-3 text-foreground/80">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  <span>Wine Region Experiences</span>
                </li>
                <li className="flex items-center gap-3 text-foreground/80">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  <span>Wildlife & Nature Tours</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
