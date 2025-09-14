import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Truck, Package, Weight, Ruler } from "lucide-react";

const EquipmentSection = () => {
  const equipment = [
    {
      title: "12 ton - 14 Pallets Tautliner",
      capacity: "12 tonnes",
      pallets: "14 pallets",
      description: "Perfect for medium-sized loads with weather protection",
      icon: Package,
      specs: ["6m x 2.4m deck", "Curtain sides", "Weather protection", "Urban access"]
    },
    {
      title: "12 ton - 14 Pallets Flat Top",
      capacity: "12 tonnes",
      pallets: "14 pallets",
      description: "Open deck transport for oversized or unusual shaped cargo",
      icon: Truck,
      specs: ["6m x 2.4m deck", "Open top loading", "Crane accessible", "Flexible loading"]
    },
    {
      title: "22-24 Pallets Tautliner",
      capacity: "22-24 tonnes",
      pallets: "Up to 45 pallets",
      description: "High capacity transport with mezzanine floor option",
      icon: Weight,
      specs: ["12m x 2.4m deck", "Mezz floor option", "45 pallet capacity", "Long distance"]
    },
    {
      title: "34 Pallets B-Double",
      capacity: "34+ tonnes",
      pallets: "Up to 65 pallets",
      description: "Maximum capacity B-Double for large volume freight",
      icon: Ruler,
      specs: ["19m total length", "Mezz floor option", "65 pallet capacity", "Interstate priority"]
    }
  ];

  return (
    <section id="equipment" className="py-20 bg-gradient-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our Fleet & Equipment
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Modern, well-maintained fleet with specialized equipment to handle 
            any transport requirement from small loads to B-Double capacity.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {equipment.map((item, index) => (
            <Card 
              key={item.title}
              className="group hover:shadow-elegant transition-smooth animate-scale-in bg-card border-border/50"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-accent rounded-lg p-3 group-hover:scale-110 transition-smooth">
                    <item.icon className="w-8 h-8 text-accent-foreground" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-xl text-foreground mb-2">{item.title}</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      {item.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-primary/5 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-primary">{item.capacity}</div>
                    <div className="text-sm text-muted-foreground">Capacity</div>
                  </div>
                  <div className="bg-accent/5 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-accent">{item.pallets}</div>
                    <div className="text-sm text-muted-foreground">Pallets</div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground mb-3">Specifications:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {item.specs.map((spec, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        {spec}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EquipmentSection;