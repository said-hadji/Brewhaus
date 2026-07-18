import features from '../data/features.js';
import SectionHeading from './SectionHeading.jsx';
import FeatureCard from './FeatureCard.jsx';

const WhyChooseUs = () => {
  return (
    <section className="py-20 md:py-28 bg-accent/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why Brewhaus"
          title="Why Choose Us"
          description="Four small commitments that add up to a better cup, every visit."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
