import { useMemo, useState } from 'react';
import menuItems, { menuCategories } from '../data/menuItems.js';
import SectionHeading from './SectionHeading.jsx';
import MenuItemCard from './MenuItemCard.jsx';

const PopularMenu = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return menuItems;
    return menuItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="menu" className="py-20 md:py-28 bg-accent/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="On the Menu"
          title="Popular Menu"
          description="Browse by category to find your next favorite order."
        />

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {menuCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                activeCategory === category
                  ? 'bg-primary text-white shadow-soft'
                  : 'bg-white text-ink/70 hover:bg-primary/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularMenu;
