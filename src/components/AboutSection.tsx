import { useEffect, useState } from "react";

const AboutSection = () => {
  const [aboutData, setAboutData] = useState(null);

  useEffect(() => {
    fetch("https://fastgrowingtransport.com.au/admin/api/about")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
            console.log("API of aboutsection Response:", data);
          setAboutData(data.data);
        }
      })
      .catch((err) => console.error("Error fetching about data:", err));
  }, []);

  if (!aboutData) {
    return (
      <section id="about" className="py-20 bg-gradient-card">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xl text-muted-foreground">Loading...</p>
        </div>
      </section>
    );
  }

  return (
    <section id="about" className="py-20 bg-gradient-card">
      <div className="container mx-auto px-4">
        {/* Title & Description */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            {aboutData.title}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {aboutData.description}
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {aboutData.features.map((feature, index) => (
            <div
              key={feature.id}
              className="text-center group animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-gradient-accent rounded-full p-6 inline-block mb-6 group-hover:scale-110 transition-smooth shadow-card">
                <img
                  src={feature.icon}
                  alt={feature.title}
                  className="w-10 h-10 mx-auto"
                />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
