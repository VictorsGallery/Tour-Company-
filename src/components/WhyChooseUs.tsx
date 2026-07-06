import { Star, Shield, Heart, Clock } from "lucide-react";

const WhyChooseUs = () => {
  const features = [
    {
      icon: <Star className="w-6 h-6" />,
      title: "Highly Rated",
      description: "Consistently excellent reviews from travelers worldwide. Your satisfaction is our top priority.",
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Local Guides",
      description: "Knowledgeable and passionate about sharing South African culture, history, and hidden gems.",
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Flexible & Personalized",
      description: "Tours and transfers tailored to your group size, schedule, and unique interests.",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Comfort & Safety First",
      description: "Modern vehicles, experienced drivers, and fully licensed operations for every trip.",
    },
  ];

  return (
    <section className="py-20 lg:py-32 bg-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-foreground rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-foreground rounded-full blur-3xl transform translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold font-semibold text-sm uppercase tracking-wider mb-4 block">Why Choose Us</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Experience the Difference
          </h2>
          <p className="text-primary-foreground/70 text-lg">
            We combine personalized experiences, top-rated service, and local expertise to show you the best of South Africa.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-primary-foreground/5 backdrop-blur-sm rounded-2xl p-6 lg:p-8 border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-all duration-300 group"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gold/20 text-gold mb-5 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="font-display text-xl font-bold text-primary-foreground mb-3">{feature.title}</h3>
              <p className="text-primary-foreground/70 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
