import { Truck, Menu, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoFgt from "@/assets/logo-fgt.png";

const Header = () => {
  return (
    <header className="bg-gradient-hero text-primary-foreground shadow-elegant sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top bar with contact info */}
        {/* <div className="hidden md:flex justify-end items-center py-2 text-sm border-b border-primary-glow/20">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>+61 4 3376 5719</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>info@fastgrowingtransport.com.au</span>
            </div>
          </div>
        </div> */}
        
        {/* Main header */}
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center gap-4">
            <img src={logoFgt} alt="Fast Growing Transport" className="h-12 w-12" />
            <div>
              <h1 className="text-2xl font-bold">Fast Growing Transport</h1>
              <p className="text-sm text-primary-foreground/80">Reliable Transport Solutions Since 2019</p>
            </div>
          </div>
          
          <nav className="hidden lg:flex items-center gap-8">
            <a href="#about" className="hover:text-accent transition-smooth">About</a>
             <a href="#blogs" className="hover:text-accent transition-smooth">Blogs</a>
            <a href="#services" className="hover:text-accent transition-smooth">Services</a>
            <a href="#equipment" className="hover:text-accent transition-smooth">Equipment</a>
            <a href="#contact" className="hover:text-accent transition-smooth">Contact</a>
            <Button variant="hero" size="lg">Get Quote</Button>
          </nav>
          
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;