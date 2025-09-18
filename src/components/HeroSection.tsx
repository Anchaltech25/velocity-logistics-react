import { Button } from "@/components/ui/button";
import { Truck, MapPin, Clock, Shield } from "lucide-react";
import heroTransport from "@/assets/hero-transport.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroTransport})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/50" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-primary-foreground">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Reliable & On time
            <span className="block text-accent"> Transport Services</span>
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Australia's fastest growing transport company, delivering excellence across the Australia wide since 2019
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button variant="hero" size="lg" className="text-lg px-8 py-4">
              <a href="#contact">Get Instant Quote</a>
            </Button>
            <Button variant="transport" size="lg" className="text-lg px-8 py-4">
             <a href="#services">Our Services</a>
            </Button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            <div className="text-center animate-scale-in">
              <div className="bg-accent/20 rounded-full p-4 inline-block mb-3">
                <Truck className="w-8 h-8 text-accent" />
              </div>
              <div className="text-3xl font-bold text-accent">50+</div>
              <div className="text-sm text-primary-foreground/80">Deliveries Monthly</div>
            </div>
            
            <div className="text-center animate-scale-in" style={{ animationDelay: "0.1s" }}>
              <div className="bg-accent/20 rounded-full p-4 inline-block mb-3">
                <MapPin className="w-8 h-8 text-accent" />
              </div>
              <div className="text-3xl font-bold text-accent">All States</div>
              <div className="text-sm text-primary-foreground/80">Australia wide Coverage</div>
            </div>
            
            <div className="text-center animate-scale-in" style={{ animationDelay: "0.2s" }}>
              <div className="bg-accent/20 rounded-full p-4 inline-block mb-3">
                <Clock className="w-8 h-8 text-accent" />
              </div>
              <div className="text-3xl font-bold text-accent">24/7</div>
              <div className="text-sm text-primary-foreground/80">Support Available</div>
            </div>
            
            <div className="text-center animate-scale-in" style={{ animationDelay: "0.3s" }}>
              <div className="bg-accent/20 rounded-full p-4 inline-block mb-3">
                <Shield className="w-8 h-8 text-accent" />
              </div>
              <div className="text-3xl font-bold text-accent">100%</div>
              <div className="text-sm text-primary-foreground/80">Insured Cargo</div>
            </div>
          </div>
        </div>
      </div>
      

      {/* Floating Elements */}
      <div className="absolute bottom-10 left-10 animate-float hidden lg:block">
        <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-full p-4">
          <Truck className="w-8 h-8 text-accent" />
        </div>
      </div>
      
      <div className="absolute top-20 right-10 animate-float hidden lg:block" style={{ animationDelay: "1s" }}>
        <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-full p-3">
          <Shield className="w-6 h-6 text-accent" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;