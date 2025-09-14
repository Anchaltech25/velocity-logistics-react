import { CheckCircle, TrendingUp, Users, Award } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-gradient-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About Fast Growing Transport
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Established in 2019 in Australia, we've been rapidly expanding and providing 
            excellent transport services across the country. Our commitment to timely delivery 
            and customer satisfaction sets us apart in the industry.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center group animate-scale-in">
            <div className="bg-gradient-accent rounded-full p-6 inline-block mb-6 group-hover:scale-110 transition-smooth shadow-card">
              <TrendingUp className="w-10 h-10 text-accent-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">Rapid Growth</h3>
            <p className="text-muted-foreground">
              Australia's fastest growing transport company with expanding fleet and services.
            </p>
          </div>
          
          <div className="text-center group animate-scale-in" style={{ animationDelay: "0.1s" }}>
            <div className="bg-gradient-accent rounded-full p-6 inline-block mb-6 group-hover:scale-110 transition-smooth shadow-card">
              <CheckCircle className="w-10 h-10 text-accent-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">Reliability</h3>
            <p className="text-muted-foreground">
              On-time delivery guaranteed with real-time tracking and professional service.
            </p>
          </div>
          
          <div className="text-center group animate-scale-in" style={{ animationDelay: "0.2s" }}>
            <div className="bg-gradient-accent rounded-full p-6 inline-block mb-6 group-hover:scale-110 transition-smooth shadow-card">
              <Users className="w-10 h-10 text-accent-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">Expert Team</h3>
            <p className="text-muted-foreground">
              Experienced drivers and logistics professionals dedicated to excellence.
            </p>
          </div>
          
          <div className="text-center group animate-scale-in" style={{ animationDelay: "0.3s" }}>
            <div className="bg-gradient-accent rounded-full p-6 inline-block mb-6 group-hover:scale-110 transition-smooth shadow-card">
              <Award className="w-10 h-10 text-accent-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">Excellence</h3>
            <p className="text-muted-foreground">
              Award-winning service quality and customer satisfaction since 2019.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;