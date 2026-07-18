import featuredProducts from '../data/featuredProducts.js';
import SectionHeading from './SectionHeading.jsx';
import ProductCard from './ProductCard.jsx';

const FeaturedCoffee = () => {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Fan Favorites"
          title="Featured Coffee"
          description="A short list of what our regulars order most — brewed fresh, every single time."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCoffee;
