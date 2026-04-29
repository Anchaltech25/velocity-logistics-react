import { useEffect, useState } from "react";
import {
  Truck,
  MapPin,
  Phone,
  Mail,
  Facebook,
  Twitter,
  Linkedin,
} from "lucide-react";
import logoFgt from "@/assets/logo-fgt.png";

const Footer = () => {
  const [settings, setSettings] = useState(null);

  // Fetch settings API
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/settings")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setSettings(data.data);
        }
      })
      .catch((err) => console.error("Error fetching settings:", err));
  }, []);

  return (
    <footer className="bg-gradient-hero text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img
                src={logoFgt}
                alt="Fast Growing Transport"
                className="h-10 w-10"
              />
              <div>
                <h3 className="text-xl font-bold">Fast Growing Transport</h3>
                <p className="text-primary-foreground/80 text-sm">Since 2019</p>
              </div>
            </div>
            <p className="text-primary-foreground/90 mb-6 max-w-md">
              Australia's fastest growing transport company, providing reliable
              and efficient transport solutions across the nation with
              professional service and competitive rates.
            </p>
            <div className="flex gap-4">
              <div className="bg-primary-foreground/10 p-2 rounded-lg hover:bg-accent transition-smooth cursor-pointer">
                <Facebook className="w-5 h-5" />
              </div>
              <div className="bg-primary-foreground/10 p-2 rounded-lg hover:bg-accent transition-smooth cursor-pointer">
                <Twitter className="w-5 h-5" />
              </div>
              <div className="bg-primary-foreground/10 p-2 rounded-lg hover:bg-accent transition-smooth cursor-pointer">
                <Linkedin className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#about"
                  className="text-primary-foreground/80 hover:text-accent transition-smooth"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-primary-foreground/80 hover:text-accent transition-smooth"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#equipment"
                  className="text-primary-foreground/80 hover:text-accent transition-smooth"
                >
                  Equipment
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-primary-foreground/80 hover:text-accent transition-smooth"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-primary-foreground/80 hover:text-accent transition-smooth"
                >
                  Get Quote
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent" />
                <span className="text-primary-foreground/80">
                  {settings?.phone_number || "+61 4 3376 5719"}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent" />
                <span className="text-primary-foreground/80">
                  {settings?.email || "info@fastgrowingtransport.com.au"}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-accent" />
                <span className="text-primary-foreground/80">
                  {settings?.address ||
                    "12, McBeth place, Doonside, NSW Postcode 2767"}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Truck className="w-5 h-5 text-accent" />
                <span className="text-primary-foreground/80">
                  Australia Wide Service
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/70 text-sm">
              © 2025 Fast Growing Transport. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a
                href="#"
                className="text-primary-foreground/70 hover:text-accent transition-smooth"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-primary-foreground/70 hover:text-accent transition-smooth"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-primary-foreground/70 hover:text-accent transition-smooth"
              >
                Insurance
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
