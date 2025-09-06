import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-6">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary">
              Our Story
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Since 1985, Bella Vista has been a cornerstone of fine dining in the heart of the city. 
              What began as a small family restaurant has grown into a beloved institution, 
              yet we've never lost sight of our core values: exceptional food, warm hospitality, 
              and a commitment to our community.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our chef-driven kitchen celebrates both traditional techniques and modern innovation, 
              sourcing ingredients from local farms and artisans to create dishes that honor 
              the seasons and delight the senses.
            </p>
            
            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              {[
                { title: "Farm to Table", description: "Locally sourced, seasonal ingredients" },
                { title: "Award Winning", description: "Recognized for culinary excellence" },
                { title: "Private Events", description: "Elegant spaces for special occasions" },
                { title: "Wine Selection", description: "Curated collection from around the world" }
              ].map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-amber rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-primary mb-1">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Cards */}
          <div className="space-y-6">
            <Card className="shadow-card border-0 bg-card/80 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-amber mb-2">38+</div>
                <div className="text-sm text-muted-foreground">Years of Excellence</div>
              </CardContent>
            </Card>
            
            <Card className="shadow-card border-0 bg-card/80 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-amber mb-2">15,000+</div>
                <div className="text-sm text-muted-foreground">Happy Customers</div>
              </CardContent>
            </Card>
            
            <Card className="shadow-card border-0 bg-card/80 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-amber mb-2">5★</div>
                <div className="text-sm text-muted-foreground">Average Rating</div>
              </CardContent>
            </Card>
            
            <Card className="shadow-card border-0 bg-card/80 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-amber mb-2">50+</div>
                <div className="text-sm text-muted-foreground">Signature Dishes</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;