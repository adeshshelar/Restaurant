import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import dessertImage from "@/assets/dessert-featured.jpg";
import salmonImage from "@/assets/salmon-featured.jpg";
import cocktailImage from "@/assets/cocktail-featured.jpg";

const dishes = [
  {
    id: 1,
    name: "Pan-Seared Salmon",
    description: "Fresh Atlantic salmon with seasonal vegetables and herb butter, served with roasted fingerling potatoes.",
    price: "$28",
    image: salmonImage,
    category: "Main Course"
  },
  {
    id: 2,
    name: "Chocolate Decadence",
    description: "Rich dark chocolate mousse with fresh berries and gold leaf, paired with vanilla bean ice cream.",
    price: "$14",
    image: dessertImage,
    category: "Dessert"
  },
  {
    id: 3,
    name: "Signature Cocktail",
    description: "House-crafted spirit blend with fresh herbs, citrus, and premium ingredients from our bar.",
    price: "$16",
    image: cocktailImage,
    category: "Beverage"
  }
];

const FeaturedDishes = () => {
  return (
    <section className="py-20 px-6 bg-gradient-warm">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-4">
            Featured Dishes
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our chef's carefully crafted selection of seasonal favorites, 
            each dish prepared with passion and the finest ingredients.
          </p>
        </div>

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {dishes.map((dish) => (
            <Card key={dish.id} className="group card-hover border-0 shadow-card bg-card/80 backdrop-blur-sm">
              <div className="relative overflow-hidden rounded-t-lg">
                <img 
                  src={dish.image} 
                  alt={dish.name}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-amber text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                    {dish.category}
                  </span>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-heading text-xl font-semibold text-primary">
                    {dish.name}
                  </h3>
                  <span className="text-2xl font-bold text-amber">
                    {dish.price}
                  </span>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {dish.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View Full Menu CTA */}
        <div className="text-center">
          <Button variant="menu" size="lg" className="text-lg px-8 py-3">
            Explore Full Menu
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDishes;