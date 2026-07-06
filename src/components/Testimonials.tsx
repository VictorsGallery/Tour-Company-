import { Star, Quote } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import sarahPhoto from "@/assets/testimonials/sarah.jpg";
import jamesPhoto from "@/assets/testimonials/james.jpg";
import lisaPhoto from "@/assets/testimonials/lisa.jpg";
import michaelPhoto from "@/assets/testimonials/michael.jpg";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah M.",
      location: "London, UK",
      rating: 5,
      text: "Absolutely incredible experience! Our guide was knowledgeable, friendly, and made our Cape Peninsula tour unforgettable. The views were breathtaking!",
      avatars: [{ src: sarahPhoto, alt: "Sarah" }],
    },
    {
      name: "James & Lisa",
      location: "Sydney, Australia",
      rating: 5,
      text: "Professional service from start to finish. Airport pickup was punctual, the vehicle was comfortable, and our driver knew all the best spots. Highly recommend!",
      avatars: [
        { src: jamesPhoto, alt: "James" },
        { src: lisaPhoto, alt: "Lisa" },
      ],
    },
    {
      name: "Michael T.",
      location: "New York, USA",
      rating: 5,
      text: "The wine tour exceeded all expectations. We visited stunning estates, had amazing food, and learned so much about South African wines. Perfect day out!",
      avatars: [{ src: michaelPhoto, alt: "Michael" }],
    },
  ];

  const initials = (label: string) =>
    label
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join("");

  return (
    <section className="py-20 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-4 block">Testimonials</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            What Our Guests Say
          </h2>
          <p className="text-muted-foreground text-lg">
            Join hundreds of satisfied travelers who have experienced the Cape with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-6 lg:p-8 shadow-card hover:shadow-elevated transition-all duration-300 relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-primary/10" />
              
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-gold fill-gold" />
                ))}
              </div>
              
              {/* Text */}
              <p className="text-foreground/80 mb-6 leading-relaxed">{testimonial.text}</p>
              
              {/* Author */}
              <div className="border-t border-border pt-4">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {testimonial.avatars.map((avatar, i) => (
                      <Avatar
                        key={`${testimonial.name}-${avatar.alt}-${i}`}
                        className="h-10 w-10 ring-2 ring-card ring-offset-2 ring-offset-background"
                      >
                        <AvatarImage src={avatar.src} alt={avatar.alt} />
                        <AvatarFallback className="text-xs font-semibold">
                          {initials(avatar.alt)}
                        </AvatarFallback>
                      </Avatar>
                    ))}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground leading-tight">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="flex justify-center items-center gap-4 mt-12">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-gold fill-gold" />
            ))}
          </div>
          <span className="text-foreground font-semibold">4.9/5</span>
          <span className="text-muted-foreground">from 500+ reviews</span>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
