import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import emailjs from "emailjs-com";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID, // your service ID
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID, // your template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY // your public key
      )
      .then(() => {
        toast({
          title: "Enquiry Sent!",
          description: "We'll get back to you within 24 hours.",
        });
        setFormData({ name: "", email: "", message: "" });
      })
      .catch(() => {
        toast({
          title: "Error",
          description: "Failed to send enquiry. Please try again later.",
          variant: "destructive",
        });
      })
      .finally(() => setLoading(false));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Get Your Transport Quote
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to move your cargo? Contact our team for competitive rates and experience Australia's most reliable transport service.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8 animate-scale-in">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">Get In Touch</h3>
              <p className="text-muted-foreground mb-8">
                Our experienced team is ready to handle your transport needs.
                Contact us today for immediate assistance and competitive rates.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <Card className="border-border/50 bg-gradient-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-gradient-accent rounded-lg p-2">
                      <Phone className="w-5 h-5 text-accent-foreground" />
                    </div>
                    <h4 className="font-semibold text-foreground">Phone</h4>
                  </div>
                  <p className="text-muted-foreground">+61 4 3376 5719</p>
                  <p className="text-sm text-muted-foreground">Mon-Fri 6AM-6PM</p>
                </CardContent>
              </Card>

              <Card className="border-border/50 bg-gradient-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-gradient-accent rounded-lg p-2">
                      <Mail className="w-5 h-5 text-accent-foreground" />
                    </div>
                    <h4 className="font-semibold text-foreground">Email</h4>
                  </div>
                  <p className="text-muted-foreground">info@fastgrowingtransport.com.au</p>
                  <p className="text-sm text-muted-foreground">24/7 Response</p>
                </CardContent>
              </Card>

              <Card className="border-border/50 bg-gradient-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-gradient-accent rounded-lg p-2">
                      <MapPin className="w-5 h-5 text-accent-foreground" />
                    </div>
                    <h4 className="font-semibold text-foreground">Head Office</h4>
                  </div>
                  <p className="text-muted-foreground">
                    12, McBeth place, Doonside, NSW Postcode 2767
                  </p>
                  <p className="text-sm text-muted-foreground">Australia Wide</p>
                </CardContent>
              </Card>

              <Card className="border-border/50 bg-gradient-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-gradient-accent rounded-lg p-2">
                      <Clock className="w-5 h-5 text-accent-foreground" />
                    </div>
                    <h4 className="font-semibold text-foreground">Office Hours</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">Mon-Fri 6AM-6PM</p>
                  <p className="text-muted-foreground">24/7 Available</p>
                  <p className="text-sm text-muted-foreground">Emergency Service</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="border-border/50 bg-gradient-card shadow-card animate-scale-in" style={{ animationDelay: "0.2s" }}>
            <CardHeader>
              <CardTitle className="text-2xl text-foreground">Send Enquiry</CardTitle>
              <CardDescription>
                Fill out the form below and we'll get back to you with a competitive quote.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-foreground font-medium">Full Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="border-border/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground font-medium">Email Address</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    required
                    className="border-border/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-foreground font-medium">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your transport requirements..."
                    rows={5}
                    required
                    className="border-border/50"
                  />
                </div>

                <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading}>
                  {loading ? "Sending..." : "Send Enquiry"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
