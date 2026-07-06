import { Button } from "@/components/ui/button";
import { Clock, Users, MapPin } from "lucide-react";
import peninsulaImage from "@/assets/tour-peninsula.jpg";
import winelandsImage from "@/assets/tour-winelands.jpg";
import wildlifeImage from "@/assets/tour-wildlife.jpg";

const PopularTours = () => {
  const tours = [
    {
      image: peninsulaImage,
      title: "Cape Peninsula Full Day",
      description: "Explore breathtaking coastal roads, Cape Point, and charming seaside villages.",
      duration: "8-10 hours",
      groupSize: "2-12 people",
      location: "Cape Peninsula",
      price: "From R1,200",
    },
    {
      image: winelandsImage,
      title: "Winelands Experience",
      description: "Visit world-renowned wine estates in Stellenbosch, Franschhoek, and Paarl.",
      duration: "6-8 hours",
      groupSize: "2-10 people",
      location: "Cape Winelands",
      price: "From R1,500",
    },
    {
      image: wildlifeImage,
      title: "Wildlife & Penguins",
      description: "Meet African penguins at Boulders Beach and explore local nature reserves.",
      duration: "5-6 hours",
      groupSize: "2-8 people",
      location: "Simon's Town",
      price: "From R950",
    },
  ];

  return (
    <section id="tours" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-4 block">Popular Experiences</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Unforgettable Adventures
          </h2>
          <p className="text-muted-foreground text-lg">
            Choose from our most loved tours, each designed to showcase the best of Cape Town and beyond.
          </p>
        </div>

        {/* Tours Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-500 flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  {tour.price}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-display text-xl font-bold text-foreground mb-2">{tour.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 flex-grow">{tour.description}</p>
                
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>{tour.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-primary" />
                    <span>{tour.groupSize}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{tour.location}</span>
                  </div>
                </div>
                
                <Button variant="default" className="w-full">
                  View Details
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            View All Tours
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PopularTours;
