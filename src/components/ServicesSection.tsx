import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const ServicesSection = () => {
  const [servicesData, setServicesData] = useState(null);

  useEffect(() => {
    fetch("https://fastgrowingtransport.com.au/admin/api/services")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          console.log("API of services Response:", data);
          setServicesData(data.data);
        }
      })
      .catch((err) => console.error("Error fetching services:", err));
  }, []);

  if (!servicesData) {
    return (
      <section id="services" className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xl text-muted-foreground">Loading...</p>
        </div>
      </section>
    );
  }

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Title & Description */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            {servicesData.title}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {servicesData.description}
          </p>
        </div>

        {/* Features as Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.features.map((feature, index) => (
            <Card
              key={feature.id}
              className="group hover:shadow-elegant transition-smooth animate-scale-in border-border/50 bg-gradient-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="text-center pb-4">
                <div className="bg-gradient-accent rounded-full p-6 inline-block mb-4 group-hover:scale-110 transition-smooth">
                 <img
  src={
    feature.icon
      ? feature.icon
      : "https://fastgrowingtransport.com.au/admin/images/default-icon.png"
  }
  alt={feature.title}
  className="w-10 h-10 mx-auto object-contain"
/>

                </div>
                <CardTitle className="text-2xl text-foreground">{feature.title}</CardTitle>
                <CardDescription className="text-muted-foreground text-base">
                  {feature.description}
                </CardDescription>
              </CardHeader>

              <CardContent>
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
