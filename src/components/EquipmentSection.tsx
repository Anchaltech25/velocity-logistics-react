import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const EquipmentSection = () => {
  const [equipmentData, setEquipmentData] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/equipments")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data.length > 0) {
          setEquipmentData(data.data[0]); // API returns an array, we take the first object
        }
      })
      .catch((err) => console.error("Error fetching equipments:", err));
  }, []);

  if (!equipmentData) {
    return (
      <section id="equipment" className="py-20 bg-gradient-card">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xl text-muted-foreground">Loading...</p>
        </div>
      </section>
    );
  }

  return (
    <section id="equipment" className="py-20 bg-gradient-card">
      <div className="container mx-auto px-4">
        {/* Section Title & Description */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            {equipmentData.section_title}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {equipmentData.section_description}
          </p>
        </div>

        {/* Equipment Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {equipmentData.cards.map((item, index) => (
            <Card
              key={index}
              className="group hover:shadow-elegant transition-smooth animate-scale-in bg-card border-border/50"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-accent rounded-lg p-3 group-hover:scale-110 transition-smooth">
                    <img
                      src={item.icon}
                      alt={item.title}
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-xl text-foreground mb-2">
                      {item.title}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      {item.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                {/* Capacity & Spaces */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-primary/5 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-primary">
                      {item.capacity}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Capacity
                    </div>
                  </div>
                  <div className="bg-accent/5 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-accent">
                      {item.spaces}
                    </div>
                    <div className="text-sm text-muted-foreground">Spaces</div>
                  </div>
                </div>

                {/* Specifications */}
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground mb-3">
                    Specifications:
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {item.specifications.map((spec, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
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
