import { Coffee, Truck, Award, Armchair } from 'lucide-react';

const icons = { Coffee, Truck, Award, Armchair };

const FeatureCard = ({ feature }) => {
  const Icon = icons[feature.icon] || Coffee;

  return (
    <article className="group bg-white rounded-xl2 shadow-card p-7 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft">
      <div className="mx-auto mb-5 w-14 h-14 rounded-full bg-accent flex items-center justify-center text-primary-dark transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
        <Icon size={24} />
      </div>
      <h3 className="font-display text-lg font-semibold text-primary-dark">{feature.title}</h3>
      <p className="mt-2 text-sm text-ink/65 leading-relaxed">{feature.description}</p>
    </article>
  );
};

export default FeatureCard;
