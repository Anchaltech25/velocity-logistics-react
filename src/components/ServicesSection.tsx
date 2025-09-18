import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Truck, Package } from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: MapPin,
      title: "Local Sydney",
      description: "Fast and reliable transport services within Sydney metropolitan area with same-day delivery options.",
      features: ["Same-day delivery", "Real-time tracking", "Flexible scheduling", "Professional drivers"],
      delay: "0s"
    },
    {
      icon: Truck,
      title: "Interstate Transport",
      description: "Australia-wide interstate transport solutions connecting all major cities and regional areas.",
      features: ["Door-to-door service", "Express options", "Cargo insurance", "24/7 monitoring"],
      delay: "0.1s"
    },
    {
      icon: Package,
      title: "Road Freight",
      description: "Efficient and safe road freight services tailored to your specific cargo requirements.",
      features: ["Heavy cargo handling", "Specialized equipment", "Secure packaging", "Temperature control"],
      delay: "0.2s"
    }
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our Transport Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive transport solutions designed to meet your interstate transport needs 
            Australia wide with professional service and competitive rates.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={service.title}
              className="group hover:shadow-elegant transition-smooth animate-scale-in border-border/50 bg-gradient-card"
              style={{ animationDelay: service.delay }}
            >
              <CardHeader className="text-center pb-4">
                <div className="bg-gradient-accent rounded-full p-6 inline-block mb-4 group-hover:scale-110 transition-smooth">
                  <service.icon className="w-10 h-10 text-accent-foreground" />
                </div>
                <CardTitle className="text-2xl text-foreground">{service.title}</CardTitle>
                <CardDescription className="text-muted-foreground text-base">
                  {service.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-2 h-2 bg-accent rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Button variant="transport" className="w-full mt-6">
                  Get Quote
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;