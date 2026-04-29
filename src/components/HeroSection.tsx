import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Truck,
  MapPin,
  Clock,
  Shield,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const HeroSection = () => {
  const [banners, setBanners] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Fetch banners
  useEffect(() => {
    const fetchBanner = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/banners");
        const data = await res.json();
        if (data?.status === "success") setBanners(data.data);
      } catch (error) {
        console.error("Error fetching banners:", error);
      }
    };
    fetchBanner();
  }, []);

  // Auto slide every 5 seconds
  useEffect(() => {
    if (!banners.length) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [banners]);

  const banner = banners[currentIndex];

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden transition-all duration-700">
      {/* Slider Background */}
      <div className="absolute inset-0">
        {banners.map((b, i) => (
          <img
            key={b.id}
            src={b.image}
            alt={b.title}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              i === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          />
        ))}

        {/* Fixed Dark overlay - using proper blue color */}
        <div className="absolute inset-0 bg-blue-900/70 z-20"></div>
      </div>

      {/* Content */}
      <div className="relative z-30 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            {banner
              ? banner.title.split(" ").slice(0, 3).join(" ")
              : "Reliable & On time"}
            <span className="block text-accent">
              {banner
                ? banner.title.split(" ").slice(3).join(" ")
                : "Transport Services"}
            </span>
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
            {banner
              ? banner.description
              : "Australia's fastest growing transport company, delivering excellence across Australia wide since 2019"}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button variant="hero" size="lg" className="text-lg px-8 py-4">
              <a href="#contact">Get Instant Quote</a>
            </Button>
            <Button variant="transport" size="lg" className="text-lg px-8 py-4">
              <a href="#services">Our Services</a>
            </Button>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-8">
            <div className="text-center animate-scale-in">
              <div className="bg-accent/20 rounded-full p-4 inline-block mb-3">
                <Truck className="w-8 h-8 text-accent" />
              </div>
              <div className="text-3xl font-bold text-accent">50+</div>
              <div className="text-sm text-white/80">Deliveries Monthly</div>
            </div>
            <div
              className="text-center animate-scale-in"
              style={{ animationDelay: "0.1s" }}
            >
              <div className="bg-accent/20 rounded-full p-4 inline-block mb-3">
                <MapPin className="w-8 h-8 text-accent" />
              </div>
              <div className="text-3xl font-bold text-accent">All States</div>
              <div className="text-sm text-white/80">
                Australia Wide Coverage
              </div>
            </div>
            <div
              className="text-center animate-scale-in"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="bg-accent/20 rounded-full p-4 inline-block mb-3">
                <Clock className="w-8 h-8 text-accent" />
              </div>
              <div className="text-3xl font-bold text-accent">24/7</div>
              <div className="text-sm text-white/80">Support Available</div>
            </div>
            <div
              className="text-center animate-scale-in"
              style={{ animationDelay: "0.3s" }}
            >
              <div className="bg-accent/20 rounded-full p-4 inline-block mb-3">
                <Shield className="w-6 h-6 text-accent" />
              </div>
              <div className="text-3xl font-bold text-accent">100%</div>
              <div className="text-sm text-white/80">Insured Cargo</div>
            </div>
          </div>
        </div>
      </div>

      {/* Slider Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-5 top-1/2 transform -translate-y-1/2 bg-primary/50 p-3 rounded-full hover:bg-primary/70 z-30"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-5 top-1/2 transform -translate-y-1/2 bg-primary/50 p-3 rounded-full hover:bg-primary/70 z-30"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex gap-2 z-30">
        {banners.map((_, i) => (
          <button
            key={i}
            className={`w-3 h-3 rounded-full ${
              i === currentIndex ? "bg-accent" : "bg-white/50"
            }`}
            onClick={() => setCurrentIndex(i)}
          />
        ))}
      </div>

      {/* Floating Elements */}
      <div className="absolute bottom-10 left-10 animate-float hidden lg:block z-30">
        <div className="bg-white/10 backdrop-blur-sm rounded-full p-4">
          <Truck className="w-8 h-8 text-accent" />
        </div>
      </div>

      <div
        className="absolute top-20 right-10 animate-float hidden lg:block z-30"
        style={{ animationDelay: "1s" }}
      >
        <div className="bg-white/10 backdrop-blur-sm rounded-full p-3">
          <Shield className="w-6 h-6 text-accent" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
