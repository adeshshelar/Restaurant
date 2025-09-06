import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import FeaturedDishes from "@/components/FeaturedDishes";
import About from "@/components/About";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <Navigation />
      
      {/* Hero Section */}
      <section id="home">
        <Hero />
      </section>
      
      {/* Featured Dishes Section */}
      <section id="menu">
        <FeaturedDishes />
      </section>
      
      {/* About Section */}
      <section id="about">
        <About />
      </section>
      
      {/* Contact Section */}
      <section id="contact">
        <Contact />
      </section>
      
      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Restaurant Info */}
            <div className="col-span-2">
              <h3 className="font-heading text-2xl font-bold mb-4">Bella Vista</h3>
              <p className="text-primary-foreground/80 mb-4 leading-relaxed">
                Experience exceptional dining with locally-sourced ingredients and 
                time-honored recipes. Creating memorable moments since 1985.
              </p>
              <p className="text-primary-foreground/60 text-sm">
                © 2024 Bella Vista Restaurant. All rights reserved.
              </p>
            </div>
            
            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <a href="#menu" className="block text-primary-foreground/80 hover:text-amber transition-colors">Menu</a>
                <a href="#about" className="block text-primary-foreground/80 hover:text-amber transition-colors">About Us</a>
                <a href="#contact" className="block text-primary-foreground/80 hover:text-amber transition-colors">Contact</a>
                <a href="#" className="block text-primary-foreground/80 hover:text-amber transition-colors">Private Events</a>
              </div>
            </div>
            
            {/* Contact Info */}
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-primary-foreground/80 text-sm">
                <p>123 Culinary Street</p>
                <p>Downtown District</p>
                <p>City, State 12345</p>
                <p className="pt-2">(555) 123-4567</p>
                <p>info@bellavista.com</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default Index;