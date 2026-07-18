import { Star, Quote } from 'lucide-react';

const TestimonialCard = ({ testimonial }) => {
  const { name, role, avatar, rating, review } = testimonial;

  return (
    <article className="shrink-0 w-75 sm:w-85 snap-center bg-white rounded-xl2 shadow-card p-6 flex flex-col">
      <Quote className="text-secondary/50" size={28} />
      <p className="mt-4 text-sm text-ink/70 leading-relaxed flex-1">{review}</p>
      <div className="mt-5 flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={14}
            className={i < rating ? 'fill-secondary text-secondary' : 'text-primary/15'}
          />
        ))}
      </div>
      <div className="mt-4 flex items-center gap-3">
        <img src={avatar} alt={name} className="w-11 h-11 rounded-full object-cover" />
        <div>
          <p className="text-sm font-semibold text-primary-dark">{name}</p>
          <p className="text-xs text-ink/55">{role}</p>
        </div>
      </div>
    </article>
  );
};

export default TestimonialCard;
